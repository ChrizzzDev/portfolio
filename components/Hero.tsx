import Image from "next/image";


export default function Hero() {
  return (
    <div className="relative w-[860px] h-[284px]">
      {/* Background Card */}
      <div
        className="absolute top-0 left-0 w-[850px] h-[274px] rounded-[32px] border-t border-l border-[#333333] bg-[#1E1E1E]/15 backdrop-blur-lg"
      />

      {/* Top Card */}
      <div
        className="absolute top-[10px] left-[10px] w-[850px] h-[274px] rounded-[32px] border-t border-l border-[#333333] backdrop-blur-lg flex flex-col justify-center pl-16 pr-8"
        style={{
          background: 'linear-gradient(90deg, rgba(18, 18, 18, 0.4) 0%, rgba(32, 32, 32, 0.4) 100%)'
        }}
      >
        <div className="space-y-6">
          <h1 className="text-[56px] leading-tight font-medium text-white tracking-[-0.02em] text-shadow-[3px_4px_6px_rgba(233,233,233,0.25)]">
            I am Hector Morett
          </h1>
          <p className="text-[40px] leading-tight text-white/90 tracking-[-0.02em] font-light">
            <span className="inline-flex items-center bg-[#1A1A1A] px-2 py-1 mr-2 group">
              <span className="relative inline-grid overflow-hidden">
                <span
                  className="col-start-1 row-start-1 mx-auto transition-all duration-200 cubic-bezier(0.4, 0, 0.2, 1)
                   group-hover:-translate-y-full group-hover:opacity-0"
                >
                  Backend
                </span>

                <span
                  className="col-start-1 row-start-1 mx-auto opacity-0 translate-y-full
                   transition-all duration-200 cubic-bezier(0.4, 0, 0.2, 1)
                   group-hover:translate-y-0 group-hover:opacity-100"
                >
                  Software
                </span>
              </span>
            </span>
            engineer.
          </p>
          {/* Tech Stack Icons */}
          <div className="flex items-center pt-2 bg-[#202020]/50">
            
          </div>
        </div>
      </div>
    </div>
  );
}