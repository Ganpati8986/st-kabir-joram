// import type { Metadata } from "next";
// import PageBanner from "@/components/PageBanner";
// import NoticeBoard from "@/components/NoticeBoard";

// export const metadata: Metadata = { title: "Notice Board", description: "Latest circulars, exam notices, events and holidays." };

// export default function Page() {
//   return (
//     <>
//       <PageBanner title="Notice Board" />
//       <section className="section bg-sand"><div className="wrap max-w-4xl"><NoticeBoard /></div></section>
//     </>
//   );
// }


import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import NoticeBoard from "@/components/NoticeBoard";

export const metadata: Metadata = {
  title: "Notice Board",
  description: "Latest circulars, exam notices, events and holidays.",
};

export default function Page() {
  return (
    <>
      <PageBanner title="Notice Board" />
      <section className="bg-sand pb-16 pt-12 md:pb-24 md:pt-16">
        <div className="wrap max-w-4xl">
          <NoticeBoard />
        </div>
      </section>
    </>
  );
}
