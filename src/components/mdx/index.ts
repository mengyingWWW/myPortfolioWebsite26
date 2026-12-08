import FullWidthImage from './FullWidthImage.astro';
import ImageText from './ImageText.astro';
import Carousel from './Carousel.astro';
import VideoEmbed from './VideoEmbed.astro';
import Em from '@/components/ui/Em.astro';

/**
 * Components available inside every project .mdx file without importing them.
 * `em` makes *italics* and <em> render as the page's emphasis style.
 */
export const mdxComponents = {
  FullWidthImage,
  ImageText,
  Carousel,
  VideoEmbed,
  em: Em,
};
