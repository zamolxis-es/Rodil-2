import Image from 'next/image';

interface ImageCardProps {
  src: string;
  alt: string;
  title?: string;
  category?: string;
}

export default function ImageCard({ src, alt, title, category }: ImageCardProps) {
  return (
    <div className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
      <div className="relative overflow-hidden aspect-[4/3]">
        <Image
          src={src}
          alt={alt}
          width={600}
          height={450}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        {category && (
          <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="text-sm font-medium bg-accent-500 px-3 py-1 rounded-full">
              {category}
            </span>
          </div>
        )}
      </div>
      {title && (
        <div className="p-4">
          <h3 className="text-lg font-bold text-neutral-900 group-hover:text-primary-600 transition-colors">
            {title}
          </h3>
        </div>
      )}
    </div>
  );
}
