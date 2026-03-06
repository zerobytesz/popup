function StepRenderer({ step, answers, setAnswers }) {
  const currentAnswer = answers[step.id] || { step_id: step.id };
  const update = (data) =>
    setAnswers((prev) => ({
      ...prev,
      [step.id]: { ...currentAnswer, ...data },
    }));

  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
      <h2 className="text-xl font-bold text-slate-900 leading-snug">
        {step.title}
      </h2>

      <div className="space-y-3">
        {step.field_type === "rating" && (
          <div className="flex gap-4 justify-center py-8 bg-slate-50 rounded-[2rem] border border-slate-100 shadow-inner">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => update({ answer_value: n })}
                className={`text-4xl transition-all hover:scale-125 ${currentAnswer.answer_value >= n ? "text-emerald-500 drop-shadow-sm" : "text-slate-200"}`}
              >
                ★
              </button>
            ))}
          </div>
        )}

        {(step.field_type === "radio" || step.field_type === "checkbox") &&
          step.options?.map((opt) => (
            <label
              key={opt.id}
              className={`flex items-center gap-4 px-6 py-4 rounded-2xl border-2 transition-all cursor-pointer ${
                (
                  step.field_type === "radio"
                    ? currentAnswer.option_id === opt.id
                    : currentAnswer.option_id?.includes(opt.id)
                )
                  ? "border-emerald-500 bg-emerald-50/50"
                  : "border-slate-100 bg-white hover:border-slate-200"
              }`}
            >
              <input
                type={step.field_type}
                className="hidden"
                checked={
                  step.field_type === "radio"
                    ? currentAnswer.option_id === opt.id
                    : currentAnswer.option_id?.includes(opt.id)
                }
                onChange={() =>
                  step.field_type === "radio"
                    ? update({ option_id: opt.id })
                    : update({
                        option_id: currentAnswer.option_id?.includes(opt.id)
                          ? currentAnswer.option_id.filter((i) => i !== opt.id)
                          : [...(currentAnswer.option_id || []), opt.id],
                      })
                }
              />
              <span className="font-bold text-slate-700 text-sm">
                {opt.option_text}
              </span>
            </label>
          ))}

        {step.field_type === "radio_textarea" &&
          step.options?.map((opt) => (
            <div key={opt.id} className="space-y-3">
              <label
                className={`flex items-center gap-4 px-6 py-4 rounded-2xl border-2 cursor-pointer transition-all ${currentAnswer.option_id === opt.id ? "border-emerald-500 bg-emerald-50/50" : "border-slate-100 bg-white"}`}
              >
                <input
                  type="radio"
                  className="hidden"
                  checked={currentAnswer.option_id === opt.id}
                  onChange={() =>
                    update({ option_id: opt.id, answer_value: "" })
                  }
                />
                <span className="font-bold text-slate-700 text-sm">
                  {opt.option_text}
                </span>
              </label>
              {currentAnswer.option_id === opt.id &&
                !opt.option_text.toLowerCase().includes("no") && (
                  <textarea
                    autoFocus
                    className="w-full p-5 bg-white border-2 border-emerald-100 rounded-[1.5rem] focus:border-emerald-500 outline-none text-sm min-h-[120px] animate-in slide-in-from-top-2"
                    placeholder="Tell us what happened..."
                    value={currentAnswer.answer_value || ""}
                    onChange={(e) => update({ answer_value: e.target.value })}
                  />
                )}
            </div>
          ))}

        {step.field_type === "nps" && (
          <div className="flex gap-1">
            {[...Array(11).keys()].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => update({ answer_value: n })}
                className={`flex-1 h-10 rounded-xl font-black text-[10px] border-2 transition-all ${currentAnswer.answer_value === n ? "bg-slate-900 border-slate-900 text-white" : "bg-white border-slate-100 text-slate-400"}`}
              >
                {n}
              </button>
            ))}
          </div>
        )}

        {step.field_type === "textarea" && (
          <textarea
            className="w-full p-5 bg-slate-50 border-2 border-slate-100 rounded-3xl focus:bg-white focus:border-emerald-500 outline-none h-32 text-sm font-medium"
            placeholder="Share your feedback..."
            value={currentAnswer.answer_value || ""}
            onChange={(e) => update({ answer_value: e.target.value })}
          />
        )}
      </div>
    </div>
  );
}

export default StepRenderer;
