#!/usr/bin/env python
"""
Utility script to manage users and fix database issues
"""
import os
import sys
import django

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'sunuaudio_backend.settings')
django.setup()

from users.models import User, UserProfile
from django.db import transaction

def list_users():
    """List all users in the database"""
    print("=== Users in Database ===")
    users = User.objects.all().order_by('id')
    for user in users:
        print(f"ID: {user.id}")
        print(f"  Email: {user.email}")
        print(f"  Username: {user.username}")
        print(f"  Role: {user.role}")
        print(f"  Is Active: {user.is_active}")
        print(f"  Is Staff: {user.is_staff}")
        print(f"  Date Joined: {user.date_joined}")
        print("---")

def fix_empty_emails():
    """Fix users with empty email addresses"""
    print("=== Fixing Empty Emails ===")
    empty_email_users = User.objects.filter(email='')
    
    if not empty_email_users.exists():
        print("No users with empty emails found.")
        return
    
    print(f"Found {empty_email_users.count()} users with empty emails:")
    
    for user in empty_email_users:
        print(f"  User ID {user.id}: {user.username}")
        
        # Try to set email from username if it looks like an email
        if user.username and '@' in user.username:
            user.email = user.username
            user.save()
            print(f"    Fixed: set email to {user.email}")
        else:
            # Delete user if no valid email can be found
            user.delete()
            print(f"    Deleted: no valid email found")

def check_duplicates():
    """Check for duplicate email addresses"""
    print("=== Checking for Duplicate Emails ===")
    from django.db.models import Count
    
    duplicates = User.objects.values('email').annotate(
        count=Count('email')
    ).filter(count__gt=1, email__isnull=False).exclude(email='')
    
    if not duplicates.exists():
        print("No duplicate emails found.")
        return
    
    print(f"Found {len(duplicates)} duplicate email addresses:")
    
    for dup in duplicates:
        email = dup['email']
        count = dup['count']
        print(f"  {email}: {count} users")
        
        # Show the users with this email
        users_with_email = User.objects.filter(email=email).order_by('id')
        for user in users_with_email:
            print(f"    - ID: {user.id}, Username: {user.username}, Created: {user.date_joined}")

def create_test_user():
    """Create a test user for development"""
    print("=== Creating Test User ===")
    
    test_email = "test@sunuaudio.com"
    
    # Check if user already exists
    if User.objects.filter(email=test_email).exists():
        print(f"User with email {test_email} already exists.")
        return
    
    try:
        with transaction.atomic():
            user = User.objects.create_user(
                email=test_email,
                username="Test User",
                password="testpassword123",
                role="user"
            )
            
            # Create user profile
            UserProfile.objects.create(user=user)
            
            print(f"Created test user: {user.email}")
            print(f"  ID: {user.id}")
            print(f"  Username: {user.username}")
            print(f"  Role: {user.role}")
            
    except Exception as e:
        print(f"Error creating test user: {e}")

def main():
    """Main function"""
    if len(sys.argv) < 2:
        print("Usage: python manage_users.py [command]")
        print("Commands:")
        print("  list - List all users")
        print("  fix-emails - Fix users with empty emails")
        print("  check-duplicates - Check for duplicate emails")
        print("  create-test - Create a test user")
        return
    
    command = sys.argv[1]
    
    if command == "list":
        list_users()
    elif command == "fix-emails":
        fix_empty_emails()
    elif command == "check-duplicates":
        check_duplicates()
    elif command == "create-test":
        create_test_user()
    else:
        print(f"Unknown command: {command}")

if __name__ == "__main__":
    main() 