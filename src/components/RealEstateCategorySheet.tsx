import {
  allEstateEntryCategoryOption,
  estateEntryCategoryOptions,
  type EstateEntryCategoryId,
} from "../data/estateData";

const categoryButtonFrames: Record<EstateEntryCategoryId, string> = {
  all: "",
  villa: "left-0 top-8 h-[108px] w-[107.67px]",
  officetel: "left-[113.67px] top-8 h-[108px] w-[107.67px]",
  "commercial-office": "left-[227.33px] top-8 h-[108px] w-[107.67px]",
  "one-two-room": "left-0 top-[146px] h-[88px] w-[164.5px]",
  apartment: "left-[170.5px] top-[146px] h-[88px] w-[164.5px]",
};

export const RealEstateCategorySheet = ({
  onClose,
  onSelectCategory,
}: {
  onClose: () => void;
  onSelectCategory: (categoryId: EstateEntryCategoryId) => void;
}) => {
  return (
    <section
      aria-label="부동산 매물 종류 선택"
      className="absolute left-0 top-0 z-30 flex h-full w-full items-end"
    >
      <button
        type="button"
        aria-label="부동산 매물 종류 선택 닫기"
        className="absolute left-0 top-0 h-full w-full bg-zinc-800 opacity-35"
        onClick={onClose}
      />
      <div className="relative flex w-full flex-col items-start rounded-[16px_16px_0px_0px] bg-neutral-50 shadow-shadow-200">
        <div className="relative flex w-full flex-col items-center overflow-hidden rounded-[16px_16px_0px_0px] px-5 py-2">
          <div className="h-1.5 w-8 rounded-full bg-[#1111111f]" />
        </div>
        <div className="relative flex w-full flex-col items-start px-5 py-3">
          <div className="relative h-[234px] w-[335px]">
            <img
              className="absolute left-0 top-0 h-[234px] w-[335px]"
              alt="부동산 매물 종류"
              src="/icons/property-type-content-slot.svg"
            />
            {estateEntryCategoryOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                aria-label={option.analyticsName}
                className={`absolute rounded-xl ${categoryButtonFrames[option.id]}`}
                onClick={() => onSelectCategory(option.id)}
              />
            ))}
          </div>
        </div>
        <div className="relative flex w-[375px] flex-col items-start bg-neutral-50">
          <div className="relative flex w-full items-center p-5 pt-3">
            <div className="relative flex w-[335px] items-center gap-2">
              <button
                type="button"
                aria-label={allEstateEntryCategoryOption.analyticsName}
                className="relative flex flex-1 flex-col items-center justify-center overflow-hidden rounded-xl bg-zinc-800 px-6 py-3"
                onClick={() => onSelectCategory(allEstateEntryCategoryOption.id)}
              >
                <span className="inline-flex flex-col items-start px-0 py-0.5">
                  <span className="inline-flex items-center gap-1">
                    <span className="inline-flex items-center justify-center">
                      <span className="mt-[-1.00px] w-fit whitespace-nowrap font-label-large text-[length:var(--label-large-font-size)] font-[number:var(--label-large-font-weight)] leading-[var(--label-large-line-height)] tracking-[var(--label-large-letter-spacing)] text-white [font-style:var(--label-large-font-style)]">
                        모든 매물 보기
                      </span>
                    </span>
                  </span>
                </span>
              </button>
            </div>
          </div>
          <div className="relative flex h-[34px] w-full flex-col items-center justify-center self-stretch">
            <div className="relative flex w-full flex-col items-center justify-center self-stretch" />
          </div>
        </div>
      </div>
    </section>
  );
};
