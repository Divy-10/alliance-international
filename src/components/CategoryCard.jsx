import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SmartImage from './SmartImage.jsx';

export default function CategoryCard({ category }) {
  const to = `/products/${category.slug}`;
  return (
    <article className="group flex h-full flex-col border border-charcoal/[0.07] bg-white transition-shadow duration-300 hover:shadow-md">
      <Link to={to} className="block overflow-hidden" aria-label={`Explore ${category.name}`}>
        <SmartImage
          src={category.image}
          alt={category.name}
          label={category.name}
          className="aspect-[4/3]"
          imgClassName="transition-transform duration-[1400ms] ease-[var(--ease-soft)] group-hover:scale-[1.05]"
        />
      </Link>
      <div className="flex flex-1 flex-col p-7">
        <h3 className="text-[1.55rem] leading-[1.2] xl:text-[1.7rem]">
          <Link to={to} className="transition-colors hover:text-charcoal/70">
            {category.name}
          </Link>
        </h3>
        {category.description && (
          <p className="mt-3 line-clamp-3 text-[14px] leading-7 text-charcoal/65">{category.description}</p>
        )}
        <div className="min-h-7 flex-1" />
        <div className="border-t border-charcoal/10 pt-5">
          <Link
            to={to}
            className="inline-flex items-center gap-3 text-[12px] font-semibold tracking-[0.18em] text-charcoal uppercase"
          >
            Explore Category
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-charcoal/20 transition-all duration-300 group-hover:border-charcoal group-hover:bg-charcoal group-hover:text-white">
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}
