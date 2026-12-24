import React, { useCallback, useEffect, useRef, useState } from 'react';
import SnowfallCanvas from './components/SnowfallCanvas';
import AudioControls from './components/AudioControls';
import Screen1Letter from './components/Screen1Letter';
import Screen2Loading from './components/Screen2Loading';
import Screen3Tree from './components/Screen3Tree';
import { christmasAudio } from './audio/christmasAudio';
import { createWish, fetchWishes } from './services/wishesService';

export default function App() {
  const [screen, setScreen] = useState('letter'); // 'letter' | 'loading' | 'tree'
  const [wishes, setWishes] = useState([]);
  const [isLoadingWishes, setIsLoadingWishes] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [newlyAddedId, setNewlyAddedId] = useState(null);
  const [successToast, setSuccessToast] = useState('');

  const transitionTimerRef = useRef(null);
  const toastTimerRef = useRef(null);

  const loadAllWishes = useCallback(async () => {
    setIsLoadingWishes(true);
    setLoadError('');
    try {
      const list = await fetchWishes();
      setWishes(list);
    } catch (err) {
      setLoadError(err?.message || 'Không thể tải danh sách lời chúc lúc này.');
    } finally {
      setIsLoadingWishes(false);
    }
  }, []);

  useEffect(() => {
    loadAllWishes();
    return () => {
      if (transitionTimerRef.current) window.clearTimeout(transitionTimerRef.current);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, [loadAllWishes]);

  const handleOpenLetter = useCallback(() => {
    // Start continuous background Christmas music on first user click
    christmasAudio.startMusic();
    christmasAudio.playOpenEnvelopeSfx();

    // Wait briefly so user sees the wax seal melt & envelope flap open before Screen 2
    transitionTimerRef.current = window.setTimeout(() => {
      setScreen('loading');
    }, 950);
  }, []);

  const handleLoadingComplete = useCallback(() => {
    setScreen('tree');
  }, []);

  const handleCreateWish = useCallback(async ({ senderName, message, imageFile }) => {
    const saved = await createWish({ senderName, message, imageFile });
    setWishes((prev) => [...prev, saved]);
    setNewlyAddedId(saved.id);
    christmasAudio.playWishHungSfx();

    setSuccessToast(`Lời chúc từ ${saved.sender_name} đã được treo lên cây thông! 🎄`);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setSuccessToast('');
    }, 5200);
  }, []);

  const handleOpenWish = useCallback(() => {
    christmasAudio.playWishOpenSfx();
  }, []);

  return (
    <div className="christmas-app-shell">
      {/* Subtle vintage paper texture overlay */}
      <div className="paper-grain-overlay" aria-hidden="true" />

      {/* Persistent gentle snowfall across all 3 screens */}
      <SnowfallCanvas />

      {/* Persistent music & sound effects toggle in top-right corner */}
      <AudioControls />

      <main className="main-viewport">
        {screen === 'letter' && <Screen1Letter onOpen={handleOpenLetter} />}
        {screen === 'loading' && <Screen2Loading onComplete={handleLoadingComplete} />}
        {screen === 'tree' && (
          <Screen3Tree
            wishes={wishes}
            isLoadingWishes={isLoadingWishes}
            loadError={loadError}
            onRetryLoad={loadAllWishes}
            onCreateWish={handleCreateWish}
            onOpenWish={handleOpenWish}
            newlyAddedId={newlyAddedId}
            successToast={successToast}
          />
        )}
      </main>
    </div>
  );
}
