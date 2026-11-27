import {NextResponse} from "next/server";
import {db} from "@/lib/firestore";

export async function GET(){
  try{
    const [stored,zones]=await Promise.all([
      db.storeSetting.findUnique({where:{id:"store"}}),
      db.deliveryZone.findMany({where:{active:true},orderBy:[{division:"asc"},{district:"asc"},{upazila:"asc"},{name:"asc"}]})
    ]);
    // MART-FASHION IMP-02: fallback identity for storefront consumers; persisted settings override it.
    const settings={
      storeName:"MART Fashion",logoUrl:"",supportEmail:"",supportPhone:"",currency:"BDT",
      defaultDeliveryFee:120,freeShippingThreshold:3000,taxEnabled:false,taxRate:0,announcement:"",
      ...(stored||{})
    };
    return NextResponse.json({settings,zones:zones.map((z:any)=>({
      id:z.id,name:z.name,division:z.division||"",district:z.district,upazila:z.upazila||"",
      postalCode:z.postalCode||"",locationDescription:z.locationDescription||"",
      latitude:z.latitude??null,longitude:z.longitude??null,fee:Number(z.fee||0),
      freeAbove:z.freeAbove==null?null:Number(z.freeAbove),estimatedDays:Number(z.estimatedDays||3)
    }))},{headers:{"Cache-Control":"no-store"}});
  }catch(error){
    console.error("Storefront config error:",error instanceof Error?error.message:String(error));
    return NextResponse.json({error:"Store configuration is temporarily unavailable."},{status:500});
  }
}