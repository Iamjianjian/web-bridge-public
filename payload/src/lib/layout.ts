import {useVideoConfig} from 'remotion';

export interface StudioLayout {
  width: number;
  height: number;
  fps: number;
  durationInFrames: number;
  isPortrait: boolean;
  /** 安全区边距（竖屏适配抖音/小红书底部字幕与右侧图标避让） */
  padX: number;
  padTop: number;
  padBottom: number;
  titleSize: number;
  h2Size: number;
  subtitleSize: number;
  bodySize: number;
  monoSize: number;
  gap: number;
  cardRadius: number;
}

export function useStudioLayout(): StudioLayout {
  const {width, height, fps, durationInFrames} = useVideoConfig();
  const isPortrait = height > width;

  return {
    width,
    height,
    fps,
    durationInFrames,
    isPortrait,
    padX: isPortrait ? 72 : 112,
    padTop: isPortrait ? 130 : 78,
    padBottom: isPortrait ? 210 : 88,
    titleSize: isPortrait ? 74 : 84,
    h2Size: isPortrait ? 46 : 50,
    subtitleSize: isPortrait ? 30 : 30,
    bodySize: isPortrait ? 25 : 23,
    monoSize: isPortrait ? 21 : 20,
    gap: isPortrait ? 26 : 32,
    cardRadius: 24,
  };
}
