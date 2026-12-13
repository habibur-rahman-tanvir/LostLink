export default function Loading() {
  return (
    <div className="mx-auto min-h-[55vh] w-[min(1160px,calc(100%_-_48px))] py-[70px] max-[720px]:w-[min(calc(100%_-_34px),_560px)]">
      <div className="grid grid-cols-3 gap-[19px] max-[720px]:grid-cols-1">
        {[1, 2, 3].map((n) => (
          <div className="overflow-hidden rounded-[15px] border border-line bg-surface transition-[transform,box-shadow] duration-200 hover:-translate-y-[3px] hover:shadow-[0_12px_30px_#1b3c2812]" key={n}>
            <div className="relative grid h-[193px] place-items-center overflow-hidden bg-[linear-gradient(135deg,#eef3ed,#e2ece4)] text-[#91a69a] [&_img]:h-full [&_img]:w-full [&_img]:object-cover max-[720px]:h-[210px]" />
            <div className="p-4">
              <div className="h-3 w-[38%] rounded-md bg-soft" />
              <div className="mt-[15px] h-[17px] w-[70%] rounded-md bg-soft" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
