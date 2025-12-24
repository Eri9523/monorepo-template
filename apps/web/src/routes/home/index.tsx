import { DefaultLoading } from "@monorepo-template/lib";

export const Component = () => {
  return (
    <div className="flex flex-col items-center gap-8">
      <h1 className="text-white text-center text-xl border border-white min-w-full">
        Home page
      </h1>
      <div className="items-center">
        <DefaultLoading />
      </div>
    </div>
  );
};
