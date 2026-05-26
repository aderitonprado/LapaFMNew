import TrackPlayer, { Event } from 'react-native-track-player';

export async function playbackService() {
  // Escuta o botão de Play da barra de notificações
  TrackPlayer.addEventListener(Event.RemotePlay, async () => {
    await TrackPlayer.play();
  });

  // Escuta o botão de Pause da barra de notificações
  TrackPlayer.addEventListener(Event.RemotePause, async () => {
    await TrackPlayer.pause();
  });

  // Escuta o botão de Stop ou quando o usuário fecha o app pelas notificações
  TrackPlayer.addEventListener(Event.RemoteStop, async () => {
    await TrackPlayer.stop();
  });
}
