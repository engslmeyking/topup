// Edit your shop here. Prices are in USD.
const KHR_PER_USD = 4000; // sample rate, set your own
const EVENT_DAYS = 5;     // demo countdown length
const BUNDLES = [ // picture in img/ (swap in your own), name, contents (en, km), price
  ["bundle-ninja.svg","50M Diamonds + Blaster & Ninja",["Water Blaster skin · Ninja outfit","ស្គីនកាំភ្លើងទឹក · ឈុតនីនចា"],5],
  ["bundle-skins.svg","100M Diamonds + 12 Skins Set",["Outfits · accessories · 2 cars","ឈុត · គ្រឿងតុបតែង · ឡាន 2"],10]
];
const BONUS_X = 10; // 10 = ten times the diamonds, 1 = no offer
const PACKS = [ // diamonds before the offer, price, picture in img/
  [5000,0.5,"gems"],[10000,1,"gems"],[15000,1.5,"gems"],[20000,2,"chest-blue"],
  [25000,2.5,"chest-blue"],[30000,3,"chest-blue"],[50000,5,"chest-purple"],[100000,10,"chest-purple"],
  [250000,25,"chest-pink"],[500000,50,"chest-gold"]
];
const PAYMENTS = [["KHQR","KHQR"],["E-wallet","កាបូបអេឡិចត្រូនិក"],["Bank transfer","ផ្ទេរតាមធនាគារ"]];
const TEXT = { // [English, Khmer]
  select:["Select","ជ្រើសរើស"], selected:["Selected ✓","បានជ្រើស ✓"], delivery:["Player ID · Mail delivery","លេខអ្នកលេង · ផ្ញើតាមប្រអប់សំបុត្រ"], zoomIn:["Enlarge picture","ពង្រីករូប"], close:["Close","បិទ"],
  center:["Meow Meow Topup top-up center","មជ្ឈមណ្ឌលបញ្ចូលពេជ្រ"], account:["Your game account","គណនីហ្គេមរបស់អ្នក"], nopass:["No password needed","មិនត្រូវការពាក្យសម្ងាត់"],
  checkId:["Check ID","ពិនិត្យលេខ"], idOk:["✓ Format looks right. Demo: the account is not looked up.","✓ ទម្រង់ត្រឹមត្រូវ។ គំរូសាកល្បង៖ មិនបានស្វែងរកគណនីទេ។"],
  navTop:["Top up","បញ្ចូលពេជ្រ"], navBundles:["Bundles","កញ្ចប់"], navHow:["How to buy","របៀបទិញ"], navHelp:["Help","ជំនួយ"],
  event:["Limited event","ព្រឹត្តិការណ៍មានកំណត់"], heroText:["50M diamonds, a blaster skin and a ninja outfit.","ពេជ្រ 50M ស្គីនកាំភ្លើង និងឈុតនីនចា។"],
  days:["days","ថ្ងៃ"], hours:["hours","ម៉ោង"], mins:["min","នាទី"], secs:["sec","វិនាទី"], getEvent:["Get bundle","ទិញកញ្ចប់"],
  bundles:["Event bundles","កញ្ចប់ពិសេស"], packs:["Diamond packs","កញ្ចប់ពេជ្រ"], order:["Your order","ការបញ្ជាទិញ"],
  pid:["Player ID","លេខសម្គាល់អ្នកលេង"], payment:["Payment method","វិធីបង់ប្រាក់"], buy:["Buy now","ទិញឥឡូវ"],
  none:["Nothing selected","មិនទាន់ជ្រើសរើស"], diamonds:["diamonds","ពេជ្រ"], offer:["x10 diamonds on every pack","ពេជ្រ x10 គ្រប់កញ្ចប់"],
  how1:["Choose a bundle or diamond pack.","ជ្រើសរើសកញ្ចប់ ឬពេជ្រ។"], how2:["Enter your Player ID.","បញ្ចូលលេខអ្នកលេងរបស់អ្នក។"], how3:["Pick a payment method and confirm.","ជ្រើសវិធីបង់ប្រាក់ ហើយបញ្ជាក់។"],
  q1:["Is this a real shop?","តើនេះជាហាងពិតទេ?"], a1:["No. It is a demo. Nothing is charged or delivered.","ទេ។ នេះជាគំរូសាកល្បង។ មិនមានការកាត់ប្រាក់ ឬផ្ញើពេជ្រទេ។"],
  q2:["Where do I find my Player ID?","តើរកលេខអ្នកលេងនៅឯណា?"], a2:["Usually on your profile screen in the game.","ជាធម្មតានៅលើទំព័រប្រវត្តិរូបក្នុងហ្គេម។"],
  demo:["Demo store. No real payments.","ហាងសាកល្បង។ គ្មានការបង់ប្រាក់ពិតទេ។"],
  badId:["Enter a Player ID of 5 to 12 digits.","សូមបញ្ចូលលេខអ្នកលេង 5 ដល់ 12 ខ្ទង់។"],
  noItem:["Choose a bundle or pack.","សូមជ្រើសរើសកញ្ចប់។"], noPay:["Choose a payment method.","សូមជ្រើសវិធីបង់ប្រាក់។"],
  check:["Check your order","ពិនិត្យការបញ្ជាទិញ"], warn:["Check your ID. A wrong ID usually can't be reversed.","សូមពិនិត្យលេខសម្គាល់។ បើខុស ជាធម្មតាមិនអាចកែវិញបានទេ។"],
  player:["Player","អ្នកលេង"], item:["Item","ទំនិញ"], pay:["Payment","ការបង់ប្រាក់"], total:["Total","សរុប"], orderNo:["Order","លេខបញ្ជាទិញ"],
  back:["Back","ត្រឡប់"], confirm:["Confirm","បញ្ជាក់"], done:["Done","រួចរាល់"], complete:["Demo order complete ✅","ការបញ្ជាទិញសាកល្បងរួចរាល់ ✅"], nothing:["Nothing was charged or delivered.","មិនមានការកាត់ប្រាក់ ឬផ្ញើទំនិញទេ។"]
};
