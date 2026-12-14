export default function Loading() {
  return (
    <div className="mx-auto min-h-[55vh] w-[min(1160px,calc(100%-48px))] py-17.5 max-[720px]:w-[min(calc(100%-34px),560px)]">
      <div className="grid grid-cols-3 gap-4.75 max-[720px]:grid-cols-1">
        {[1, 2, 3].map((n) => (
          <div
            className="overflow-hidden rounded-[15px] border border-line bg-surface transition-[transform,box-shadow] duration-200 hover:-translate-y-0.75 hover:shadow-[0_12px_30px_#1b3c2812]"
            key={n}
          >
            <div className="relative grid h-48.25 place-items-center overflow-hidden bg-[linear-gradient(135deg,#eef3ed,#e2ece4)] text-[#91a69a] [&_img]:h-full [&_img]:w-full [&_img]:object-cover max-[720px]:h-52.5" />
            <div className="p-4">
              <div className="h-3 w-[38%] rounded-md bg-soft" />
              <div className="mt-3.75 h-4.25 w-[70%] rounded-md bg-soft" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
