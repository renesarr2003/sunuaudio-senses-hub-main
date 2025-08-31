import React from 'react';
import Layout from '../components/Layout';
import ConnectivityTest from '../components/ConnectivityTest';
import BackendStatusComponent from '../components/BackendStatus';
import CatalogConnectivityTest from '../components/CatalogConnectivityTest';
import TokenConnectivityTest from '../components/TokenConnectivityTest';
import ArtistConnectivityTest from '../components/ArtistConnectivityTest';
import ArtistDashboardTest from '../components/ArtistDashboardTest';
import AudioUploadTest from '../components/AudioUploadTest';
import VideoUploadTest from '../components/VideoUploadTest';
import ArtistUploadTest from '../components/ArtistUploadTest';

const ConnectivityPage = () => {
  const [language, setLanguage] = React.useState<'fr' | 'wo'>('fr');

  return (
    <Layout language={language} onLanguageChange={setLanguage}>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Test de Connectivité</h1>
          <p className="text-gray-400">Vérifiez la connectivité de votre application</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">Test Général</h2>
            <ConnectivityTest />
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white mb-4">Statut du Backend</h2>
            <BackendStatusComponent />
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-white mb-4">Test API Token</h2>
            <TokenConnectivityTest />
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-white mb-4">Test Catalogue</h2>
            <CatalogConnectivityTest />
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-white mb-4">Test Artistes</h2>
            <ArtistConnectivityTest />
            <ArtistDashboardTest />
            <AudioUploadTest />
            <VideoUploadTest />
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-white mb-4">Test Upload Artiste - Diagnostic</h2>
            <ArtistUploadTest />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ConnectivityPage; 