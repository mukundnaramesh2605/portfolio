
import { Fragment, useState } from "react";
import { badFileCrashes, badFiles, fileStatuses, type FileStatus } from "@/data/bad-files";

type Filter = FileStatus | "all";

const tones = { fail: "text-fail", warn: "text-warn", soft: "text-soft", pass: "text-pass" } as const;
const filters = ["all", ...(Object.keys(fileStatuses) as FileStatus[])] as const;

/** Lets long names wrap after an underscore or before the extension, not mid-word. */
function FileName({ name }: { name: string }) {
  return name.split(/(?<=_)|(?=\.)/).map((part, index) => (
    <Fragment key={index}>
      {index > 0 && <wbr />}
      {part}
    </Fragment>
  ));
}

export default function FileTortureTest() {
  const [filter, setFilter] = useState<Filter>("all");
  const [activeName, setActiveName] = useState(badFiles[0].name);
  const visible = badFiles.filter((file) => filter === "all" || file.status === filter);
  const active = visible.find((file) => file.name === activeName) ?? visible[0];
  const activeStatus = fileStatuses[active.status];

  return (
    <div className="overflow-hidden rounded-lg border border-rule bg-raised" data-testid="file-torture-test">
      <p className="border-b border-rule px-4 py-4 font-mono text-lg lg:px-6 lg:text-2xl">
        {badFiles.length} broken or tricky files · {badFileCrashes} crashes
      </p>

      <div role="group" aria-label="Filter files by status" className="flex flex-wrap gap-2 border-b border-rule px-4 py-4 lg:px-6">
        {filters.map((value) => {
          const count = value === "all" ? badFiles.length : badFiles.filter((f) => f.status === value).length;
          return (
            <button
              key={value}
              type="button"
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
              className="label min-h-11 cursor-pointer rounded-md border border-rule px-3 hover:border-link aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper"
            >
              {value === "all" ? "All" : fileStatuses[value].label} {count}
            </button>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-[1fr_17rem]">
        <ul className="grid min-h-[22rem] grid-cols-3 content-start gap-x-2 gap-y-4 p-4 sm:grid-cols-5 lg:grid-cols-5 lg:p-6">
          {visible.map((file) => {
            const extension = file.name.split(".").pop();
            const status = fileStatuses[file.status];
            return (
              <li key={file.name}>
                <button
                  type="button"
                  // Not onMouseEnter: that also fires when the page scrolls under a resting mouse.
                  onMouseMove={() => setActiveName(file.name)}
                  onFocus={() => setActiveName(file.name)}
                  onClick={() => setActiveName(file.name)}
                  data-active={file === active}
                  className="group flex w-full cursor-pointer flex-col items-center gap-2 p-1 text-center"
                >
                  <svg
                    viewBox="0 0 48 60"
                    aria-hidden="true"
                    className={`h-15 w-12 fill-paper stroke-current group-data-[active=true]:fill-current ${tones[status.tone]}`}
                  >
                    <path d="M1 1h31l15 15v43H1z" strokeWidth="2" />
                    <path d="M32 1v15h15" strokeWidth="2" className="fill-raised" />
                    <text
                      x="24"
                      y="44"
                      textAnchor="middle"
                      className="fill-ink stroke-none font-mono text-[12px] group-data-[active=true]:fill-raised"
                    >
                      {extension}
                    </text>
                  </svg>
                  <span className="w-full font-mono text-xs leading-tight wrap-anywhere"><FileName name={file.name} /></span>
                  <span className="sr-only">
                    . {file.what}. {status.label}: {file.reason}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* The same text is in each button's name, so screen readers skip this copy. */}
        <div
          aria-hidden="true"
          data-testid="file-detail"
          className="order-first min-h-44 border-b border-rule p-4 lg:order-none lg:border-b-0 lg:border-l lg:p-6"
        >
          <p className={`label ${tones[activeStatus.tone]}`}>{activeStatus.label}</p>
          <p className="mt-2 font-medium">{active.what}</p>
          <p className="mt-2 font-mono text-[0.8125rem] leading-normal">{active.reason}</p>
        </div>
      </div>
    </div>
  );
}
