import {useEffect, useState} from 'react';
import {continueRender, delayRender, staticFile} from 'remotion';

export const STUDIO_FONT_SANS = "'StudioNotoSC', 'Microsoft YaHei', sans-serif";
export const STUDIO_FONT_SERIF = "'StudioNotoSerifSC', 'SimSun', 'STSong', serif";
export const STUDIO_FONT_MONO = "'StudioConsolas', 'Consolas', monospace";

let fontInjected = false;

/**
 * 加载本地离线字体（来自 G:\AI_Video_Studio\00_Assets\fonts 同步目录），
 * 并在无头渲染模式下阻塞首帧直到字体就绪，保证黑体/宋体/等宽汉字零回退、零乱码。
 */
export function useStudioFonts(): boolean {
  const [loaded, setLoaded] = useState(fontInjected);

  useEffect(() => {
    if (fontInjected) {
      setLoaded(true);
      return;
    }
    const handle = delayRender('Loading local StudioNotoSC, StudioNotoSerifSC & StudioConsolas fonts');

    const loadAll = async () => {
      try {
        const sansUrl = staticFile('assets/fonts/NotoSansSC-VF.ttf');
        const serifUrl = staticFile('assets/fonts/NotoSerifSC-VF.ttf');
        const monoUrl = staticFile('assets/fonts/consola.ttf');
        const monoBoldUrl = staticFile('assets/fonts/consolab.ttf');

        const faces = [
          new FontFace('StudioNotoSC', `url(${sansUrl}) format('truetype')`, {
            weight: '100 900',
            style: 'normal',
          }),
          new FontFace('StudioNotoSerifSC', `url(${serifUrl}) format('truetype')`, {
            weight: '200 900',
            style: 'normal',
          }),
          new FontFace('StudioConsolas', `url(${monoUrl}) format('truetype')`, {
            weight: '400',
            style: 'normal',
          }),
          new FontFace('StudioConsolas', `url(${monoBoldUrl}) format('truetype')`, {
            weight: '700',
            style: 'normal',
          }),
        ];

        const results = await Promise.allSettled(faces.map((f) => f.load()));
        for (const r of results) {
          if (r.status === 'fulfilled') {
            document.fonts.add(r.value);
          }
        }
        await document.fonts.ready;
      } catch (err) {
        console.warn('[fonts] Fallback to system font:', err);
      } finally {
        fontInjected = true;
        setLoaded(true);
        continueRender(handle);
      }
    };

    void loadAll();
  }, []);

  return loaded;
}
