/**
 * GSAP Singleton
 * Registers all needed GSAP plugins in one place.
 * Import `gsap` from this module instead of directly from 'gsap'
 * to ensure plugins are always registered before first use.
 */
import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TextPlugin } from 'gsap/TextPlugin';

// Register all plugins once
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, TextPlugin, CustomEase);

// Register premium easing curves
CustomEase.create('expo.out', '0.16, 1, 0.3, 1');
CustomEase.create('expo.inOut', '0.87, 0, 0.13, 1');
CustomEase.create('quart.inOut', '0.76, 0, 0.24, 1');

// Default GSAP config
gsap.config({
  autoSleep: 60,
  force3D: true,
  nullTargetWarn: false,
});

export { gsap, ScrollTrigger, ScrollToPlugin, TextPlugin, CustomEase };
export default gsap;
