import { Rocket, ShieldCheck, Building2 , Star} from "lucide-react";

const Sales = () => {
  return (
    <div className="min-h-screen flex flex-row">
      <div className="bg-black h-screen flex-1 text-white flex flex-col pt-20 gap-3 pl-20">
        <div className="font-bold">11ElevenLabs</div>

        <div className="text-2xl font-medium pt-20 pb-10">Contact our Sales Team</div>

         <div className="flex gap-1"> <Rocket/> Custom pricing and elevated concurrency</div>
         <div className="flex gap-1"> <ShieldCheck/> Enterprise-grade security including SOC II, GDPR and HIPAA compliance</div>
         <div className="flex gap-1"> <Building2/> Enterprise support and SLAs</div>



         <div className="text-xs text-gray-500 pt-20">Trusted by 10,000+ leading businesses</div>
         <div className="flex gap-3"> 
            <div>Cisco</div>
            <div>T Mobiles</div>
            <div>The Walt Disney World</div>
            <div>Nvidia</div>
            <div>Salesforce</div>
         </div>
         <div className="flex gap-2">
            <Star></Star>
            <Star></Star>
            <Star></Star>
            <Star></Star>
            <Star></Star>
            <div>4.5 stars and 1,059+ reviews</div>
         </div>
      </div>

      <div className="bg-white h-screen flex-1">
        <div className="flex flex-col  justify-center items-center min-h-screen gap-6">
          <div className="flex flex-col gap-2">
            <p className="text-2xl font-bold">Contact Sales form</p>
            <p className="text-gray-600 font-thin text-sm">
              Please fill out the form below to get started
            </p>
          </div>

          <div className="flex flex-col gap-2 w-80">
            <label className="text-gray-800 font-thin">Company Website</label>
            <input
              type="text"
              className="px-4 py-2 border border-gray-300 rounded-lg"
              placeholder="elevenlabs.io"
            />
            <lable className="text-gray-800 font-thin">Business Email</lable>
            <input
              type="text"
              className="px-4 py-2 border border-gray-300 rounded-lg"
              placeholder="example@elevenlabs.io"
            />

            <div className="flex justify-start w-80">
              <div className="flex justify-start w-15 text-xs px-4 py-2 h-8 rounded-2xl bg-gray-700 text-white">
                Next
              </div>

              <div>
                <div className="underline w-30"></div>
                <div className="underline w-30"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sales;
