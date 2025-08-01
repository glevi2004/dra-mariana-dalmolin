import Link from "next/link";

interface ServiceCardProps {
  title: string;
  description: string;
  slug: string;
}

export default function ServiceCard({
  title,
  description,
  slug,
}: ServiceCardProps) {
  return (
    <Link href={`/servicos/${slug}`}>
      <div className="bg-white rounded-xl p-6 shadow-elegant hover:shadow-soft transition-all duration-300 cursor-pointer h-full border border-gray-100">
        <h3 className="font-serif text-2xl text-primary mb-4 text-shadow-elegant">
          {title}
        </h3>
        <p className="text-muted-foreground leading-relaxed mb-4">
          {description}
        </p>
        <div className="mt-auto">
          <span className="text-primary font-medium text-sm hover:text-primary-600 transition-colors inline-flex items-center">
            Saiba mais
            <svg
              className="w-4 h-4 ml-1 transition-transform duration-200 group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}
