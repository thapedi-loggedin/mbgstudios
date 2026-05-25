export function AboutContent({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      {showHeading ? (
        <h2 className="text-sm font-medium tracking-[0.3em] text-white uppercase">
          About
        </h2>
      ) : (
        <p
          className="text-sm font-medium tracking-[0.3em] text-white uppercase"
          aria-hidden
        >
          About
        </p>
      )}
      <p className="mt-8 text-base leading-relaxed text-white md:text-xl">
        MBG Studios is the brainchild of two brothers—engineers and multimedia
        creators—who bring over fifteen years of experience in construction and a
        sharp eye for detail to every frame. We combine technical precision with
        creative storytelling to deliver photography and videography that
        captures the essence of your project, event, or brand.
      </p>
    </div>
  );
}
