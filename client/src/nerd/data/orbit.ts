import type { IconType } from 'react-icons';
import { SiNextdotjs, SiReact, SiAndroid, SiShopify, SiSupabase, SiFigma, SiTailwindcss, SiTypescript, SiPostgresql, SiVercel, SiJavascript, SiGit, SiOpenai, SiClaude, SiGooglegemini, SiLangchain, SiGithubcopilot, SiPython, SiDocker, SiStripe, SiRedis, SiMysql, SiNodedotjs, SiZapier, SiMongodb, SiGraphql } from 'react-icons/si';
import { TbRocket, TbSparkles } from 'react-icons/tb';

type OrbitSlot = { Icon: IconType; label: string };

export type OrbitRing = {
  id: string;
  /** spoke + orbit radius from hub (matches --ndx-hero-orbit-* token name) */
  radiusVar: "--ndx-hero-orbit-a" | "--ndx-hero-orbit-b" | "--ndx-hero-orbit-c";
  /** Orbit guide + spoke styling tier */
  layer: "a" | "b" | "c";
  durationSec: number;
  clockwise: boolean;
  icons: OrbitSlot[];
};

export const HERO_ORBIT_RINGS: OrbitRing[] = [
  {
    id: "build",
    radiusVar: "--ndx-hero-orbit-a",
    layer: "a",
    durationSec: 70,
    clockwise: true,
    icons: [
      { Icon: SiNextdotjs, label: "NEXT" },
      { Icon: SiReact, label: "REACT" },
      { Icon: SiAndroid, label: "ANDROID" },
      { Icon: SiShopify, label: "SHOPIFY" },
      { Icon: SiSupabase, label: "SUPABASE" },
      { Icon: SiFigma, label: "FIGMA" },
      { Icon: SiTailwindcss, label: "TAILWIND" },
      { Icon: SiTypescript, label: "TS" },
      { Icon: SiPostgresql, label: "POSTGRES" },
      { Icon: SiVercel, label: "VERCEL" },
      { Icon: SiJavascript, label: "JS" },
      { Icon: SiGit, label: "GIT" },
    ],
  },
  {
    id: "ai",
    radiusVar: "--ndx-hero-orbit-b",
    layer: "b",
    durationSec: 52,
    clockwise: false,
    icons: [
      { Icon: SiOpenai, label: "OPENAI" },
      { Icon: SiClaude, label: "CLAUDE" },
      { Icon: SiGooglegemini, label: "GEMINI" },
      { Icon: SiLangchain, label: "AGENTS" },
      { Icon: SiGithubcopilot, label: "COPILOT" },
      { Icon: TbSparkles, label: "LLMS" },
      { Icon: SiPython, label: "PYTHON" },
      { Icon: SiDocker, label: "DOCKER" },
      { Icon: SiStripe, label: "STRIPE" },
      { Icon: SiRedis, label: "REDIS" },
      { Icon: SiMysql, label: "MYSQL" },
    ],
  },
  {
    id: "ship",
    radiusVar: "--ndx-hero-orbit-c",
    layer: "c",
    durationSec: 38,
    clockwise: true,
    icons: [
      { Icon: SiNodedotjs, label: "NODE" },
      { Icon: SiZapier, label: "AUTO" },
      { Icon: TbRocket, label: "SHIP" },
      { Icon: SiMongodb, label: "MONGO" },
      { Icon: SiGraphql, label: "GRAPHQL" },
    ],
  },
];
