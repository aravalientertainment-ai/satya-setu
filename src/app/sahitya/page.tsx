import FeaturedSahitya from "@/components/homepage/featured-sahitya";
import { useTranslation } from "@/lib/i18n";

export default function SahityaPage() {
    // This is a client component because useTranslation is a hook.
    // We can move the main content to a server component if needed.
    // const { t } = useTranslation();

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-4xl font-headline font-bold text-primary mb-8">
                All Literature
            </h1>
            {/* TODO: Add filtering and sorting options here */}
            <FeaturedSahitya />
        </div>
    );
}
