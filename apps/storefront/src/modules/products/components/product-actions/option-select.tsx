import { HttpTypes } from "@medusajs/types"
import { clx } from "@modules/common/components/ui"
import React from "react"

type OptionSelectProps = {
  option: HttpTypes.StoreProductOption
  current: string | undefined
  updateOption: (title: string, value: string) => void
  title: string
  name: string
  disabled: boolean
  "data-testid"?: string
}

const OptionSelect: React.FC<OptionSelectProps> = ({
  option,
  current,
  updateOption,
  title,
  name,
  "data-testid": dataTestId,
  disabled,
}) => {
  const filteredOptions = (option.values ?? []).map((v) => v.value)

  return (
    <fieldset className="flex flex-col gap-y-2.5 my-2" disabled={disabled}>
      <div className="flex items-center justify-between text-xs tracking-wider">
        <span className="text-stone-800 font-medium uppercase">{title}</span>
        {current && (
          <span className="text-[#98784d] font-semibold text-xs tracking-normal">
            {current}
          </span>
        )}
      </div>

      <div
        className="flex flex-wrap gap-2 pt-1"
        data-testid={dataTestId}
      >
        {filteredOptions.map((v) => {
          const id = `${name}-${v}`.replace(/[^A-Za-z0-9_-]/g, "-")
          const isSelected = v === current
          return (
            <div key={v} className="min-w-[48px]">
              <input
                type="radio"
                id={id}
                name={name}
                value={v}
                checked={isSelected}
                onChange={() => updateOption(option.id, v)}
                className="peer sr-only"
              />
              <label
                htmlFor={id}
                className={clx(
                  "flex items-center justify-center cursor-pointer border px-4 py-2 text-xs font-medium tracking-wide uppercase transition-all duration-200 select-none",
                  {
                    "border-[#0e0e11] bg-[#0e0e11] text-[#fbfaf8] shadow-sm ring-1 ring-[#0e0e11]":
                      isSelected,
                    "border-stone-300 bg-white text-stone-700 hover:border-stone-500 hover:text-black":
                      !isSelected,
                  }
                )}
                data-testid="option-button"
              >
                {v}
              </label>
            </div>
          )
        })}
      </div>
    </fieldset>
  )
}

export default OptionSelect
