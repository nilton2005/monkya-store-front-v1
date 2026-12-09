import Collections from "components/layout/search/collections";
import FilterList from "components/layout/search/filter";
import { sorting } from "lib/constants";
import { Suspense } from "react";
import ChildrenWrapper from "./children-wrapper";

export default function SearchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-8 text-monkya-cream sm:px-6 md:flex-row lg:px-8">
      <div className="order-first w-full flex-none md:max-w-[220px]">
        <Suspense
          fallback={
            <div className="h-24 w-full animate-pulse rounded-xl bg-monkya-surface" />
          }
        >
          <Collections />
        </Suspense>
      </div>
      <div className="order-last min-h-[60dvh] w-full md:order-none">
        <Suspense fallback={null}>
          <ChildrenWrapper>{children}</ChildrenWrapper>
        </Suspense>
      </div>
      <div className="order-none flex-none md:order-last md:w-[150px]">
        <FilterList list={sorting} title="Ordenar por" />
      </div>
    </div>
  );
}
