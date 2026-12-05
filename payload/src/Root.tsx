import React from 'react';
import {Composition} from 'remotion';
import {
  AIVideoRoadmapDemo,
  DEFAULT_DEMO_PROPS,
} from './compositions/AIVideoRoadmapDemo';
import {
  DEFAULT_ZONGZE_PROPS,
  ZongZeBio,
} from './compositions/ZongZeBio';
import {
  DEFAULT_ZONGZE_RERUN_V11_PROPS,
  ZongZeRerunV11,
} from './compositions/ZongZeRerunV11';
import {
  DEFAULT_ONE_CIRCLE_PROPS,
  OneCircleEast,
} from './compositions/OneCircleEast';
import {
  ABNoSkillGuiZhou,
  DEFAULT_AB_NOSKILL_GUIZHOU_PROPS,
} from './compositions/ABNoSkillGuiZhou';
import {
  ABWithSkillGuiZhou,
  DEFAULT_AB_WITHSKILL_GUIZHOU_PROPS,
} from './compositions/ABWithSkillGuiZhou';
import {ShanQiuMV as ShanQiuNoSkillMV} from './compositions/ShanQiuABNoSkill/ShanQiuMV';
import {ShanQiuMV as ShanQiuWithSkillMV} from './compositions/ShanQiuABWithSkill/ShanQiuMV';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* 16:9 横屏母版（B站 / YouTube / 产品演示） */}
      <Composition
        id="AIVideoRoadmap-16x9"
        component={AIVideoRoadmapDemo}
        durationInFrames={600}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={DEFAULT_DEMO_PROPS}
      />

      {/* 9:16 竖屏母版（抖音 / 小红书 / 视频号） */}
      <Composition
        id="AIVideoRoadmap-9x16"
        component={AIVideoRoadmapDemo}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={DEFAULT_DEMO_PROPS}
      />

      {/* 《绍宋 · 宗泽》史诗人物传记 16:9 全屏 SVG 电影舞台（45.00s / 1350f @ 30fps） */}
      <Composition
        id="ZongZeBio-16x9"
        component={ZongZeBio}
        durationInFrames={1350}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={DEFAULT_ZONGZE_PROPS}
      />

      {/* 《绍宋 · 宗泽》v1.1 盲测复考独立版 16:9 全屏 SVG 电影舞台（45.00s / 1350f @ 30fps） */}
      <Composition
        id="ZongZeRerunV11-16x9"
        component={ZongZeRerunV11}
        durationInFrames={1350}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={DEFAULT_ZONGZE_RERUN_V11_PROPS}
      />

      {/* 《一圆 · 东方》轻混合流超写实视觉诗 16:9 电影画幅（43.50s / 1305f @ 30fps） */}
      <Composition
        id="OneCircleEast-16x9"
        component={OneCircleEast}
        durationInFrames={1305}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={DEFAULT_ONE_CIRCLE_PROPS}
      />

      {/* 《归舟》层叠剪纸风诗意叙事动效短片 16:9（25.00s / 750f @ 30fps） */}
      <Composition
        id="ABNoSkillGuiZhou-16x9"
        component={ABNoSkillGuiZhou}
        durationInFrames={750}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={DEFAULT_AB_NOSKILL_GUIZHOU_PROPS}
      />

      {/* 《归舟》完整工作室 Skill 流水线版 16:9（25.00s / 750f @ 30fps） */}
      <Composition
        id="ABWithSkillGuiZhou-16x9"
        component={ABWithSkillGuiZhou}
        durationInFrames={750}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={DEFAULT_AB_WITHSKILL_GUIZHOU_PROPS}
      />

      {/* 《山丘》A/B 对照 · A 组无 Skill 裸跑版 16:9（136.00s / 4080f @ 30fps） */}
      <Composition
        id="ShanQiuNoSkill-16x9"
        component={ShanQiuNoSkillMV}
        durationInFrames={4080}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* 《山丘》A/B 对照 · B 组全套 Skill 驱动版 16:9（136.00s / 4080f @ 30fps） */}
      <Composition
        id="ShanQiuWithSkill-16x9"
        component={ShanQiuWithSkillMV}
        durationInFrames={4080}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
