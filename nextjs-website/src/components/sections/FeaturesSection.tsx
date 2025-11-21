"use client";

export const FeaturesSection = (): JSX.Element => {
  return (
    <div className="relative z-10 flex items-center justify-end pr-16 py-16 min-h-[500px]">
      {/* Content positioned on the right side to avoid overlap with background elements */}
      <div className="w-full max-w-[480px] p-8">
        <div className="mb-6">
          <h2 className="font-bold text-3xl mb-2 text-center">
            <span className="text-black">Our </span>
            <span className="text-[#00c6ff]">Story</span>
          </h2>
          <div className="w-16 h-1 bg-[#00c6ff] rounded mx-auto"></div>
        </div>

        <div className="space-y-4 text-gray-700 leading-relaxed">
          <p>
            We launched ZestFindz in June 2025 with a simple belief: 
            selling online should not be complicated or expensive.
          </p>

          <div>
            <p className="mb-2">We saw too many talented sellers struggling with:</p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Sky-high commission fees</li>
              <li>Complicated platforms that needed a tech degree to operate</li>
              <li>Limited tools that big brands got but small sellers could not afford</li>
            </ul>
          </div>

          <p>
            So, we built something different. A platform that combines 
            cutting-edge AI with genuine care for sellers like you.
          </p>

          <p>
            <span className="font-bold text-[#00c6ff]">Our way is simple:</span> Give you the 
            tools to succeed, charge fair fees, and get out of your way so you can 
            focus on what you do best building your business.
          </p>
        </div>
      </div>
    </div>
  );
};