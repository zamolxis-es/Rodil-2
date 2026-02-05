import ImageCard from './ImageCard';

interface GalleryGridProps {
  images: {
    src: string;
    alt: string;
    title?: string;
    category?: string;
  }[];
}

export default function GalleryGrid({ images }: GalleryGridProps) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {images.map((image, index) => (
        <ImageCard
          key={index}
          src={image.src}
          alt={image.alt}
          title={image.title}
          category={image.category}
        />
      ))}
    </div>
  );
}
