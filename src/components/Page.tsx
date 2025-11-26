import React from "react";

const Page = ({ children }: { children: React.ReactNode }) => {
  return (
    <div aria-label="page" className="flex-1 bg-slate-950 text-slate-50">
      {children}
    </div>
  );
};

export default Page;
