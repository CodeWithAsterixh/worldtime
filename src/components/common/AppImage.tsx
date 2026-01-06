import React from 'react';

/**
 * Props for the Image component.
 * @interface ImageProps
 * @extends {React.ImgHTMLAttributes<HTMLImageElement>}
 */
interface ImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  /** The source URL of the image. */
  src: string;
  /** The alternative text for the image. Defaults to 'Image Name'. */
  alt?: string;
  /** Additional CSS classes to apply to the image. */
  className?: string;
}

/**
 * A robust image component that handles loading errors by falling back to a placeholder image.
 *
 * @example
 * ```tsx
 * <Image src="/path/to/image.jpg" alt="Description" className="rounded-md" />
 * ```
 *
 * @param {ImageProps} props - The props for the image component.
 * @returns {JSX.Element} The rendered image element with error handling.
 */
function Image({
  src,
  alt = "Image Name",
  className = "",
  ...props
}: ImageProps) {
  const handleError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.target as HTMLImageElement;
    target.src = "/assets/images/no_image.png";
  };

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={handleError}
      {...props}
    />
  );
}

export default Image;


