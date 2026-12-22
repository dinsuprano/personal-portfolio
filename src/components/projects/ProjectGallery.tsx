import Image from 'next/image';

export interface ProjectImageItem {
  id: number;
  title: string;
  img: string;
}

export default function ProjectGallery({
  projectImages,
}: {
  projectImages: ProjectImageItem[];
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10">
      {projectImages.map((projectImage) => (
        <div className="pixel-panel p-2" key={projectImage.id}>
          <Image
            src={projectImage.img}
            alt={projectImage.title}
            width={600}
            height={400}
            className="w-full h-auto"
          />
        </div>
      ))}
    </div>
  );
}
