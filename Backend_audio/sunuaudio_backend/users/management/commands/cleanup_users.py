from django.core.management.base import BaseCommand
from django.db import transaction
from users.models import User, UserProfile

class Command(BaseCommand):
    help = 'Clean up duplicate or problematic users'

    def add_arguments(self, parser):
        parser.add_argument(
            '--dry-run',
            action='store_true',
            help='Show what would be done without making changes',
        )
        parser.add_argument(
            '--fix-empty-emails',
            action='store_true',
            help='Fix users with empty email addresses',
        )

    def handle(self, *args, **options):
        dry_run = options['dry_run']
        fix_empty_emails = options['fix_empty_emails']

        self.stdout.write('Starting user cleanup...')

        # Check for users with empty emails
        empty_email_users = User.objects.filter(email='')
        if empty_email_users.exists():
            self.stdout.write(f'Found {empty_email_users.count()} users with empty emails:')
            for user in empty_email_users:
                self.stdout.write(f'  - ID: {user.id}, Username: {user.username}')
            
            if fix_empty_emails and not dry_run:
                with transaction.atomic():
                    for user in empty_email_users:
                        # Set email to username if available, otherwise delete
                        if user.username and '@' in user.username:
                            user.email = user.username
                            user.save()
                            self.stdout.write(f'Fixed user {user.id}: set email to {user.email}')
                        else:
                            user.delete()
                            self.stdout.write(f'Deleted user {user.id} (no valid email)')
            elif dry_run:
                self.stdout.write('Would fix/delete users with empty emails')

        # Check for duplicate emails
        from django.db.models import Count
        duplicate_emails = User.objects.values('email').annotate(
            count=Count('email')
        ).filter(count__gt=1, email__isnull=False).exclude(email='')

        if duplicate_emails.exists():
            self.stdout.write(f'Found {len(duplicate_emails)} duplicate email addresses:')
            for dup in duplicate_emails:
                email = dup['email']
                count = dup['count']
                self.stdout.write(f'  - {email}: {count} users')
                
                if not dry_run:
                    # Keep the first user, delete the rest
                    users_with_email = User.objects.filter(email=email).order_by('id')
                    first_user = users_with_email.first()
                    users_to_delete = users_with_email.exclude(id=first_user.id)
                    
                    with transaction.atomic():
                        for user in users_to_delete:
                            self.stdout.write(f'    Deleting duplicate user {user.id}')
                            user.delete()

        # Check for orphaned profiles
        orphaned_profiles = UserProfile.objects.filter(user__isnull=True)
        if orphaned_profiles.exists():
            self.stdout.write(f'Found {orphaned_profiles.count()} orphaned profiles')
            if not dry_run:
                orphaned_profiles.delete()
                self.stdout.write('Deleted orphaned profiles')

        self.stdout.write(self.style.SUCCESS('User cleanup completed!')) 