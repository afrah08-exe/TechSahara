const SC={
H:["WhatsApp","PhonePe","Maps","Settings","Camera","YouTube","Phone","Contacts"],
W:["Ramesh (Son)","Sunita (Daughter)","Neighbour Gupta"],C:["Message box","Video call","Microphone","Send"],
P:["Ramesh (Son)","Sunita (Daughter)","Dr. Mehta"],I:["Decline","Answer"],N:["Speaker","End call"],
K:["Add contact (+)","Search"],F:["Type name","Type number","Save"],
M:["Send Money","Pay Bills","Check Balance"],B:["Electricity","Water","Mobile recharge"],Q:["Confirm (practice only)","Cancel"],
G:["Search box","Directions","Share location"],A:["Pick-up place","Drop place","Book ride"],L:["15 minutes","1 hour","Until I turn it off"],
T:["Wi-Fi","Display","Sound","Mobile data"],X:["Home Wi-Fi","Neighbour Wi-Fi","Cafe Wi-Fi"],
Z:["Photo mode","Flip camera","Shutter"],Y:["Search","Video","Play"],D:["Search apps","Install","Open"],
V:["Cut the call","Share OTP","Call back"],S2:["Open link","Delete message","Reply"],U2:["Call back","Block number","Save contact"],
U:["Torch","Calculator","Alarm"],E:["Press side button 5 times","Call SOS number","Cancel"],O:["Gallery","Select photo","Delete"],DT:["Mobile data on/off","Data saver","Usage"]};
const TOP=[0,4,6,9,14,19];
// [title, introduction, [[instruction, screen, targetIndex], ...], recap]
const TUT=[
["WhatsApp messages and voice notes","WhatsApp lets you chat with your family for free using the internet.",[["Find the green WhatsApp icon and tap it once.","H",0],["Tap your son's name to open the chat.","W",0],["Tap the microphone to record a voice note.","C",2]],"You opened WhatsApp, chose a chat and sent a voice note."],
["Phone calls","Answering and making calls is simple: green answers, red ends.",[["When the phone rings, tap the green Answer button.","I",1],["When you finish talking, tap End call.","N",1],["To call someone, tap the Phone icon.","H",6]],"Green means answer. Red means end the call."],
["Saving contacts","Saving a number with a name means you never lose it.",[["Tap the Contacts icon.","H",7],["Tap Add contact.","K",0],["After typing the name and number, tap Save.","F",2]],"A saved contact shows a name when they call you."],
["Video calls","A WhatsApp video call lets you see your grandchildren.",[["Tap the WhatsApp icon.","H",0],["Tap Sunita's name to open the chat.","W",1],["Tap the Video call button.","C",1]],"Open a chat, then tap the video camera button."],
["PhonePe basics","PhonePe sends money using UPI. This is only practice. Never type a real PIN here.",[["Tap the PhonePe icon.","H",1],["Tap Send Money.","M",0],["Check the person's name, then tap Confirm.","Q",0]],"Always check the name before paying. Never share your PIN or OTP."],
["Online bill payments","You can pay your electricity bill from your sofa.",[["Tap the PhonePe icon.","H",1],["Tap Pay Bills.","M",1],["Tap Electricity.","B",0]],"Bills are paid from the Pay Bills section. Keep the receipt."],
["Google Maps","Maps shows you the way to any place.",[["Tap the Maps icon.","H",2],["Tap the Search box and type a place.","G",0],["Tap Directions.","G",1]],"Search a place, then tap Directions."],
["Cab booking","Book a cab at home and see the driver arrive.",[["Tap the pick-up place to check where the cab will come.","A",0],["Tap the drop place.","A",1],["Tap Book ride.","A",2]],"Check pick-up and drop places before booking."],
["Sharing live location","Let your family see where you are.",[["Tap the Maps icon.","H",2],["Tap Share location.","G",2],["Choose how long to share. Tap 1 hour.","L",1]],"You can stop sharing at any time."],
["Basic settings","Settings lets you change text size, sound and more.",[["Tap the Settings icon.","H",3],["Tap Display to make text larger.","T",1],["Tap Sound to change the volume.","T",2]],"Settings controls how your phone looks and sounds."],
["Wi-Fi","Wi-Fi gives you internet without using mobile data.",[["Tap the Settings icon.","H",3],["Tap Wi-Fi.","T",0],["Tap your Home Wi-Fi network.","X",0]],"Connect only to networks you trust."],
["Camera","Take photos of family and flowers.",[["Tap the Camera icon.","H",4],["Tap Flip camera to take a selfie.","Z",1],["Tap the big Shutter button.","Z",2]],"The big round button takes the photo."],
["YouTube","YouTube has songs, bhajans, news and recipes.",[["Tap the YouTube icon.","H",5],["Tap Search and type what you want.","Y",0],["Tap a video, then tap Play.","Y",1]],"Search, tap a video, and press play."],
["Downloading applications","The Play Store is where you get new apps safely.",[["Open the Play Store and tap Search apps.","D",0],["Tap Install.","D",1],["When it finishes, tap Open.","D",2]],"Install apps only from the official store."],
["Online scams","Scammers pretend to be banks. Your bank will never ask for your OTP or PIN.",[["A caller asks for your OTP. Tap Cut the call.","V",0],["A message promises a prize. Tap Delete message.","S2",1],["Tap Block number so they cannot call again.","U2",1]],"Never share OTP, PIN or password. Hang up and tell your family."],
["Useful phone tools","Your phone has a torch, calculator and alarm.",[["Tap Torch to light up a dark room.","U",0],["Tap Calculator to add up bills.","U",1],["Tap Alarm to wake up on time.","U",2]],"Swipe down from the top of the screen to find these tools."],
["Emergency features","In India, 112 is the emergency number. Your phone can also alert family.",[["Press the side button five times quickly.","E",0],["Tap Call SOS number to alert your family.","E",1],["If this happened by mistake, tap Cancel.","E",2]],"Emergency SOS works even when the phone is locked."],
["Managing photos and files","Delete extra photos to free up space.",[["Tap Gallery to see your photos.","O",0],["Tap a photo to select it.","O",1],["Tap Delete.","O",2]],"Deleted photos often stay in a bin for 30 days first."],
["Mobile data","Mobile data uses your plan. Wi-Fi does not.",[["Tap Mobile data on/off to switch it.","DT",0],["Tap Data saver to use less data.","DT",1],["Tap Usage to see how much you used.","DT",2]],"Turn data off when you do not need it."]
];

const TUT_TEXT={
hi:[
["WhatsApp पर संदेश और वॉइस नोट","WhatsApp की मदद से आप इंटरनेट के ज़रिए अपने परिवार से मुफ़्त में बात कर सकते हैं।",["हरा WhatsApp आइकन ढूँढें और उस पर एक बार टैप करें।","चैट खोलने के लिए अपने बेटे के नाम पर टैप करें।","वॉइस नोट रिकॉर्ड करने के लिए माइक्रोफ़ोन पर टैप करें।"],"आपने WhatsApp खोला, चैट चुनी और वॉइस नोट भेजा।"],
["फ़ोन कॉल करना","कॉल का जवाब देना और कॉल करना आसान है: हरा बटन कॉल उठाता है और लाल बटन कॉल काटता है।",["फ़ोन बजने पर हरे Answer बटन पर टैप करें।","बात पूरी होने पर End call पर टैप करें।","किसी को कॉल करने के लिए Phone आइकन पर टैप करें।"],"हरा बटन कॉल उठाने और लाल बटन कॉल काटने के लिए है।"],
["कॉन्टैक्ट सेव करना","किसी नंबर को नाम के साथ सेव करने से आप उसे आसानी से ढूँढ सकते हैं।",["Contacts आइकन पर टैप करें।","Add contact पर टैप करें।","नाम और नंबर लिखने के बाद Save पर टैप करें।"],"सेव किए गए कॉन्टैक्ट से कॉल आने पर आपको उनका नाम दिखाई देगा।"],
["वीडियो कॉल करना","WhatsApp वीडियो कॉल से आप अपने परिवार और पोते-पोतियों को देख सकते हैं।",["WhatsApp आइकन पर टैप करें।","चैट खोलने के लिए सुनीता के नाम पर टैप करें।","वीडियो कॉल बटन पर टैप करें।"],"चैट खोलें और वीडियो कैमरा बटन पर टैप करें।"],
["PhonePe की मूल बातें","PhonePe UPI के ज़रिए पैसे भेजता है। यह केवल अभ्यास है। यहाँ कभी भी अपना असली PIN न डालें।",["PhonePe आइकन पर टैप करें।","Send Money पर टैप करें।","व्यक्ति का नाम जाँचें और फिर Confirm पर टैप करें।"],"पैसे भेजने से पहले नाम ज़रूर जाँचें। अपना PIN या OTP कभी साझा न करें।"],
["ऑनलाइन बिल का भुगतान","आप घर बैठे बिजली का बिल भर सकते हैं।",["PhonePe आइकन पर टैप करें।","Pay Bills पर टैप करें।","Electricity पर टैप करें।"],"बिल का भुगतान Pay Bills सेक्शन से किया जाता है। रसीद संभालकर रखें।"],
["Google Maps का इस्तेमाल","Maps आपको किसी भी जगह का रास्ता दिखाता है।",["Maps आइकन पर टैप करें।","Search box पर टैप करें और जगह का नाम लिखें।","Directions पर टैप करें।"],"जगह खोजें और फिर Directions पर टैप करें।"],
["कैब बुक करना","आप घर बैठे कैब बुक कर सकते हैं और ड्राइवर के आने का इंतज़ार कर सकते हैं।",["कैब कहाँ आएगी, यह जाँचने के लिए Pick-up place पर टैप करें।","Drop place पर टैप करें।","Book ride पर टैप करें।"],"कैब बुक करने से पहले पिक-अप और ड्रॉप की जगह जाँचें।"],
["अपनी लाइव लोकेशन साझा करना","अपने परिवार को बता सकते हैं कि आप कहाँ हैं।",["Maps आइकन पर टैप करें।","Share location पर टैप करें।","कितनी देर लोकेशन साझा करनी है, चुनें। 1 hour पर टैप करें।"],"आप किसी भी समय लोकेशन साझा करना बंद कर सकते हैं।"],
["फ़ोन की सामान्य सेटिंग्स","Settings में आप अक्षरों का आकार, आवाज़ और अन्य चीज़ें बदल सकते हैं।",["Settings आइकन पर टैप करें।","अक्षरों को बड़ा करने के लिए Display पर टैप करें।","आवाज़ बदलने के लिए Sound पर टैप करें।"],"Settings से आप अपने फ़ोन का रूप और आवाज़ बदल सकते हैं।"],
["Wi-Fi से जुड़ना","Wi-Fi से आप मोबाइल डेटा इस्तेमाल किए बिना इंटरनेट चला सकते हैं।",["Settings आइकन पर टैप करें।","Wi-Fi पर टैप करें।","अपने Home Wi-Fi नेटवर्क पर टैप करें।"],"केवल भरोसेमंद Wi-Fi नेटवर्क से जुड़ें।"],
["कैमरे का इस्तेमाल","परिवार और फूलों की तस्वीरें लें।",["Camera आइकन पर टैप करें।","सेल्फ़ी लेने के लिए Flip camera पर टैप करें।","बड़े Shutter बटन पर टैप करें।"],"बड़ा गोल बटन तस्वीर खींचता है।"],
["YouTube का इस्तेमाल","YouTube पर गाने, भजन, समाचार और रेसिपी मिलती हैं।",["YouTube आइकन पर टैप करें।","Search पर टैप करें और अपनी पसंद की चीज़ लिखें।","वीडियो पर टैप करें और फिर Play पर टैप करें।"],"खोजें, वीडियो चुनें और Play दबाएँ।"],
["नए ऐप डाउनलोड करना","Play Store वह जगह है जहाँ से आप सुरक्षित तरीके से नए ऐप ले सकते हैं।",["Play Store खोलें और Search apps पर टैप करें।","Install पर टैप करें।","डाउनलोड पूरा होने पर Open पर टैप करें।"],"ऐप केवल आधिकारिक स्टोर से ही इंस्टॉल करें।"],
["ऑनलाइन धोखाधड़ी से बचना","धोखेबाज़ बैंक कर्मचारी बनकर बात कर सकते हैं। आपका बैंक कभी भी आपका OTP या PIN नहीं माँगेगा।",["कॉलर आपका OTP माँगे तो Cut the call पर टैप करें।","इनाम का लालच देने वाला संदेश आए तो Delete message पर टैप करें।","Block number पर टैप करें ताकि वह दोबारा कॉल न कर सके।"],"OTP, PIN या पासवर्ड कभी साझा न करें। कॉल काटें और अपने परिवार को बताएँ।"],
["फ़ोन के उपयोगी टूल","आपके फ़ोन में टॉर्च, कैलकुलेटर और अलार्म जैसे टूल होते हैं।",["अँधेरे में रोशनी करने के लिए Torch पर टैप करें।","बिल जोड़ने के लिए Calculator पर टैप करें।","समय पर उठने के लिए Alarm पर टैप करें।"],"इन टूल को देखने के लिए स्क्रीन के ऊपर से नीचे की ओर स्वाइप करें।"],
["आपातकालीन सुविधाएँ","भारत में 112 आपातकालीन नंबर है। आपका फ़ोन परिवार को भी अलर्ट कर सकता है।",["साइड बटन को जल्दी से पाँच बार दबाएँ।","परिवार को अलर्ट करने के लिए Call SOS number पर टैप करें।","अगर यह गलती से हुआ है, तो Cancel पर टैप करें।"],"Emergency SOS फ़ोन लॉक होने पर भी काम कर सकता है।"],
["तस्वीरों और फ़ाइलों को संभालना","अनावश्यक तस्वीरें हटाकर फ़ोन में जगह खाली करें।",["अपनी तस्वीरें देखने के लिए Gallery पर टैप करें।","तस्वीर चुनने के लिए उस पर टैप करें।","Delete पर टैप करें।"],"हटाई गई तस्वीरें अक्सर 30 दिनों तक Bin में रहती हैं।"],
["मोबाइल डेटा का इस्तेमाल","मोबाइल डेटा आपके प्लान से इस्तेमाल होता है। Wi-Fi ऐसा नहीं करता।",["मोबाइल डेटा चालू या बंद करने के लिए Mobile data on/off पर टैप करें।","कम डेटा इस्तेमाल करने के लिए Data saver पर टैप करें।","इस्तेमाल किए गए डेटा को देखने के लिए Usage पर टैप करें।"],"जब ज़रूरत न हो तो मोबाइल डेटा बंद कर दें।"]
],
kn:[
["WhatsApp ಸಂದೇಶಗಳು ಮತ್ತು ಧ್ವನಿ ಸಂದೇಶಗಳು","ಇಂಟರ್ನೆಟ್ ಬಳಸಿ WhatsApp ಮೂಲಕ ನಿಮ್ಮ ಕುಟುಂಬದವರೊಂದಿಗೆ ಉಚಿತವಾಗಿ ಮಾತನಾಡಬಹುದು.",["ಹಸಿರು WhatsApp ಚಿಹ್ನೆಯನ್ನು ಹುಡುಕಿ ಮತ್ತು ಒಮ್ಮೆ ಟ್ಯಾಪ್ ಮಾಡಿ.","ಚಾಟ್ ತೆರೆಯಲು ನಿಮ್ಮ ಮಗನ ಹೆಸರನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ.","ಧ್ವನಿ ಸಂದೇಶವನ್ನು ರೆಕಾರ್ಡ್ ಮಾಡಲು ಮೈಕ್ರೊಫೋನ್ ಟ್ಯಾಪ್ ಮಾಡಿ."],"ನೀವು WhatsApp ತೆರೆದು, ಚಾಟ್ ಆಯ್ಕೆ ಮಾಡಿ ಧ್ವನಿ ಸಂದೇಶ ಕಳುಹಿಸಿದ್ದೀರಿ."],
["ಫೋನ್ ಕರೆಗಳು","ಕರೆ ಸ್ವೀಕರಿಸುವುದು ಮತ್ತು ಕರೆ ಮಾಡುವುದು ಸುಲಭ: ಹಸಿರು ಬಟನ್ ಕರೆ ಸ್ವೀಕರಿಸುತ್ತದೆ, ಕೆಂಪು ಬಟನ್ ಕರೆ ಮುಗಿಸುತ್ತದೆ.",["ಫೋನ್ ರಿಂಗಣಿಸಿದಾಗ ಹಸಿರು Answer ಬಟನ್ ಟ್ಯಾಪ್ ಮಾಡಿ.","ಮಾತು ಮುಗಿದಾಗ End call ಟ್ಯಾಪ್ ಮಾಡಿ.","ಯಾರಿಗಾದರೂ ಕರೆ ಮಾಡಲು Phone ಚಿಹ್ನೆ ಟ್ಯಾಪ್ ಮಾಡಿ."],"ಹಸಿರು ಬಟನ್ ಕರೆ ಸ್ವೀಕರಿಸಲು ಮತ್ತು ಕೆಂಪು ಬಟನ್ ಕರೆ ಮುಗಿಸಲು."],
["ಸಂಪರ್ಕ ಸಂಖ್ಯೆಯನ್ನು ಉಳಿಸುವುದು","ಒಂದು ಸಂಖ್ಯೆಯನ್ನು ಹೆಸರಿನೊಂದಿಗೆ ಉಳಿಸಿದರೆ ಅದನ್ನು ಸುಲಭವಾಗಿ ಹುಡುಕಬಹುದು.",["Contacts ಚಿಹ್ನೆಯನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ.","Add contact ಟ್ಯಾಪ್ ಮಾಡಿ.","ಹೆಸರು ಮತ್ತು ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿದ ನಂತರ Save ಟ್ಯಾಪ್ ಮಾಡಿ."],"ಉಳಿಸಿದ ಸಂಪರ್ಕದಿಂದ ಕರೆ ಬಂದಾಗ ಅವರ ಹೆಸರು ಕಾಣಿಸುತ್ತದೆ."],
["ವೀಡಿಯೊ ಕರೆಗಳು","WhatsApp ವೀಡಿಯೊ ಕರೆ ಮೂಲಕ ನಿಮ್ಮ ಕುಟುಂಬದವರನ್ನು ಮತ್ತು ಮೊಮ್ಮಕ್ಕಳನ್ನು ನೋಡಬಹುದು.",["WhatsApp ಚಿಹ್ನೆಯನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ.","ಚಾಟ್ ತೆರೆಯಲು ಸುನಿತಾ ಅವರ ಹೆಸರನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ.","ವೀಡಿಯೊ ಕರೆ ಬಟನ್ ಟ್ಯಾಪ್ ಮಾಡಿ."],"ಚಾಟ್ ತೆರೆಯಿರಿ ಮತ್ತು ವೀಡಿಯೊ ಕ್ಯಾಮೆರಾ ಬಟನ್ ಟ್ಯಾಪ್ ಮಾಡಿ."],
["PhonePe ಮೂಲಭೂತ ಮಾಹಿತಿ","PhonePe UPI ಮೂಲಕ ಹಣ ಕಳುಹಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ. ಇದು ಕೇವಲ ಅಭ್ಯಾಸಕ್ಕಾಗಿ. ಇಲ್ಲಿ ನಿಮ್ಮ ನಿಜವಾದ PIN ನಮೂದಿಸಬೇಡಿ.",["PhonePe ಚಿಹ್ನೆಯನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ.","Send Money ಟ್ಯಾಪ್ ಮಾಡಿ.","ವ್ಯಕ್ತಿಯ ಹೆಸರನ್ನು ಪರಿಶೀಲಿಸಿ, ನಂತರ Confirm ಟ್ಯಾಪ್ ಮಾಡಿ."],"ಹಣ ಕಳುಹಿಸುವ ಮೊದಲು ಹೆಸರನ್ನು ಪರಿಶೀಲಿಸಿ. ನಿಮ್ಮ PIN ಅಥವಾ OTP ಅನ್ನು ಯಾರೊಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ."],
["ಆನ್‌ಲೈನ್ ಬಿಲ್ ಪಾವತಿ","ನೀವು ಮನೆಯಲ್ಲೇ ಕುಳಿತು ವಿದ್ಯುತ್ ಬಿಲ್ ಪಾವತಿಸಬಹುದು.",["PhonePe ಚಿಹ್ನೆಯನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ.","Pay Bills ಟ್ಯಾಪ್ ಮಾಡಿ.","Electricity ಟ್ಯಾಪ್ ಮಾಡಿ."],"Pay Bills ವಿಭಾಗದಿಂದ ಬಿಲ್ ಪಾವತಿಸಬಹುದು. ರಸೀದಿಯನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಇಟ್ಟುಕೊಳ್ಳಿ."],
["Google Maps ಬಳಕೆ","Maps ನಿಮಗೆ ಯಾವುದೇ ಸ್ಥಳಕ್ಕೆ ಹೋಗುವ ದಾರಿಯನ್ನು ತೋರಿಸುತ್ತದೆ.",["Maps ಚಿಹ್ನೆಯನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ.","Search box ಟ್ಯಾಪ್ ಮಾಡಿ ಮತ್ತು ಸ್ಥಳದ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.","Directions ಟ್ಯಾಪ್ ಮಾಡಿ."],"ಸ್ಥಳವನ್ನು ಹುಡುಕಿ, ನಂತರ Directions ಟ್ಯಾಪ್ ಮಾಡಿ."],
["ಕ್ಯಾಬ್ ಬುಕ್ ಮಾಡುವುದು","ಮನೆಯಲ್ಲೇ ಕುಳಿತು ಕ್ಯಾಬ್ ಬುಕ್ ಮಾಡಿ ಚಾಲಕ ಬರುವುದನ್ನು ನೋಡಬಹುದು.",["ಕ್ಯಾಬ್ ಎಲ್ಲಿ ಬರಬೇಕು ಎಂದು ಪರಿಶೀಲಿಸಲು Pick-up place ಟ್ಯಾಪ್ ಮಾಡಿ.","Drop place ಟ್ಯಾಪ್ ಮಾಡಿ.","Book ride ಟ್ಯಾಪ್ ಮಾಡಿ."],"ಕ್ಯಾಬ್ ಬುಕ್ ಮಾಡುವ ಮೊದಲು ಪಿಕಪ್ ಮತ್ತು ಡ್ರಾಪ್ ಸ್ಥಳಗಳನ್ನು ಪರಿಶೀಲಿಸಿ."],
["ನಿಮ್ಮ ಲೈವ್ ಸ್ಥಳ ಹಂಚಿಕೊಳ್ಳುವುದು","ನೀವು ಎಲ್ಲಿದ್ದೀರಿ ಎಂಬುದನ್ನು ನಿಮ್ಮ ಕುಟುಂಬದವರಿಗೆ ತಿಳಿಸಬಹುದು.",["Maps ಚಿಹ್ನೆಯನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ.","Share location ಟ್ಯಾಪ್ ಮಾಡಿ.","ಎಷ್ಟು ಸಮಯ ಸ್ಥಳವನ್ನು ಹಂಚಿಕೊಳ್ಳಬೇಕು ಎಂದು ಆಯ್ಕೆ ಮಾಡಿ. 1 hour ಟ್ಯಾಪ್ ಮಾಡಿ."],"ನೀವು ಯಾವಾಗ ಬೇಕಾದರೂ ಸ್ಥಳ ಹಂಚಿಕೊಳ್ಳುವುದನ್ನು ನಿಲ್ಲಿಸಬಹುದು."],
["ಮೂಲ ಫೋನ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳು","Settings ನಲ್ಲಿ ಅಕ್ಷರಗಳ ಗಾತ್ರ, ಧ್ವನಿ ಮತ್ತು ಇತರ ಆಯ್ಕೆಗಳನ್ನು ಬದಲಾಯಿಸಬಹುದು.",["Settings ಚಿಹ್ನೆಯನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ.","ಅಕ್ಷರಗಳನ್ನು ದೊಡ್ಡದಾಗಿಸಲು Display ಟ್ಯಾಪ್ ಮಾಡಿ.","ಧ್ವನಿಯನ್ನು ಬದಲಾಯಿಸಲು Sound ಟ್ಯಾಪ್ ಮಾಡಿ."],"Settings ಮೂಲಕ ನಿಮ್ಮ ಫೋನ್‌ನ ನೋಟ ಮತ್ತು ಧ್ವನಿಯನ್ನು ಬದಲಾಯಿಸಬಹುದು."],
["Wi-Fi ಸಂಪರ್ಕ","ಮೊಬೈಲ್ ಡೇಟಾ ಬಳಸದೆ ಇಂಟರ್ನೆಟ್ ಬಳಸಲು Wi-Fi ಸಹಾಯ ಮಾಡುತ್ತದೆ.",["Settings ಚಿಹ್ನೆಯನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ.","Wi-Fi ಟ್ಯಾಪ್ ಮಾಡಿ.","ನಿಮ್ಮ Home Wi-Fi ನೆಟ್‌ವರ್ಕ್ ಟ್ಯಾಪ್ ಮಾಡಿ."],"ನಂಬಿಕಸ್ಥ Wi-Fi ನೆಟ್‌ವರ್ಕ್‌ಗಳಿಗೆ ಮಾತ್ರ ಸಂಪರ್ಕಿಸಿ."],
["ಕ್ಯಾಮೆರಾ ಬಳಕೆ","ಕುಟುಂಬದವರ ಮತ್ತು ಹೂವುಗಳ ಫೋಟೋಗಳನ್ನು ತೆಗೆಯಿರಿ.",["Camera ಚಿಹ್ನೆಯನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ.","ಸೆಲ್ಫಿ ತೆಗೆದುಕೊಳ್ಳಲು Flip camera ಟ್ಯಾಪ್ ಮಾಡಿ.","ದೊಡ್ಡ Shutter ಬಟನ್ ಟ್ಯಾಪ್ ಮಾಡಿ."],"ದೊಡ್ಡ ದುಂಡನೆಯ ಬಟನ್ ಫೋಟೋ ತೆಗೆಯುತ್ತದೆ."],
["YouTube ಬಳಕೆ","YouTube ನಲ್ಲಿ ಹಾಡುಗಳು, ಭಜನೆಗಳು, ಸುದ್ದಿ ಮತ್ತು ಅಡುಗೆ ವಿಧಾನಗಳನ್ನು ನೋಡಬಹುದು.",["YouTube ಚಿಹ್ನೆಯನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ.","Search ಟ್ಯಾಪ್ ಮಾಡಿ ಮತ್ತು ನಿಮಗೆ ಬೇಕಾದುದನ್ನು ನಮೂದಿಸಿ.","ವೀಡಿಯೊ ಆಯ್ಕೆ ಮಾಡಿ, ನಂತರ Play ಟ್ಯಾಪ್ ಮಾಡಿ."],"ಹುಡುಕಿ, ವೀಡಿಯೊ ಆಯ್ಕೆ ಮಾಡಿ ಮತ್ತು Play ಒತ್ತಿರಿ."],
["ಆ್ಯಪ್‌ಗಳನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡುವುದು","Play Store ನಿಂದ ಹೊಸ ಆ್ಯಪ್‌ಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಪಡೆಯಬಹುದು.",["Play Store ತೆರೆಯಿರಿ ಮತ್ತು Search apps ಟ್ಯಾಪ್ ಮಾಡಿ.","Install ಟ್ಯಾಪ್ ಮಾಡಿ.","ಡೌನ್‌ಲೋಡ್ ಮುಗಿದ ನಂತರ Open ಟ್ಯಾಪ್ ಮಾಡಿ."],"ಅಧಿಕೃತ ಸ್ಟೋರ್‌ನಿಂದ ಮಾತ್ರ ಆ್ಯಪ್‌ಗಳನ್ನು ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ."],
["ಆನ್‌ಲೈನ್ ವಂಚನೆಗಳಿಂದ ಸುರಕ್ಷತೆ","ವಂಚಕರು ಬ್ಯಾಂಕ್ ಸಿಬ್ಬಂದಿಯಂತೆ ನಟಿಸಬಹುದು. ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಎಂದಿಗೂ ನಿಮ್ಮ OTP ಅಥವಾ PIN ಕೇಳುವುದಿಲ್ಲ.",["ಕರೆ ಮಾಡುವವರು OTP ಕೇಳಿದರೆ Cut the call ಟ್ಯಾಪ್ ಮಾಡಿ.","ಬಹುಮಾನ ನೀಡುವುದಾಗಿ ಹೇಳುವ ಸಂದೇಶ ಬಂದರೆ Delete message ಟ್ಯಾಪ್ ಮಾಡಿ.","ಮತ್ತೆ ಕರೆ ಮಾಡದಂತೆ Block number ಟ್ಯಾಪ್ ಮಾಡಿ."],"OTP, PIN ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ. ಕರೆ ಕಡಿತಗೊಳಿಸಿ ಮತ್ತು ನಿಮ್ಮ ಕುಟುಂಬದವರಿಗೆ ತಿಳಿಸಿ."],
["ಉಪಯುಕ್ತ ಫೋನ್ ಸಾಧನಗಳು","ನಿಮ್ಮ ಫೋನ್‌ನಲ್ಲಿ ಟಾರ್ಚ್, ಕ್ಯಾಲ್ಕುಲೇಟರ್ ಮತ್ತು ಅಲಾರಂ ಇವೆ.",["ಕತ್ತಲಿನಲ್ಲಿ ಬೆಳಕು ಪಡೆಯಲು Torch ಟ್ಯಾಪ್ ಮಾಡಿ.","ಬಿಲ್‌ಗಳನ್ನು ಕೂಡಿಸಲು Calculator ಟ್ಯಾಪ್ ಮಾಡಿ.","ಸಮಯಕ್ಕೆ ಎಚ್ಚರಗೊಳ್ಳಲು Alarm ಟ್ಯಾಪ್ ಮಾಡಿ."],"ಈ ಸಾಧನಗಳನ್ನು ನೋಡಲು ಪರದೆಯ ಮೇಲಿನಿಂದ ಕೆಳಕ್ಕೆ ಸ್ವೈಪ್ ಮಾಡಿ."],
["ತುರ್ತು ಪರಿಸ್ಥಿತಿಯ ಸೌಲಭ್ಯಗಳು","ಭಾರತದಲ್ಲಿ 112 ತುರ್ತು ಸಹಾಯವಾಣಿ ಸಂಖ್ಯೆ. ನಿಮ್ಮ ಫೋನ್ ಕುಟುಂಬದವರಿಗೂ ಎಚ್ಚರಿಕೆ ನೀಡಬಹುದು.",["ಸೈಡ್ ಬಟನ್ ಅನ್ನು ತ್ವರಿತವಾಗಿ ಐದು ಬಾರಿ ಒತ್ತಿರಿ.","ನಿಮ್ಮ ಕುಟುಂಬಕ್ಕೆ ಎಚ್ಚರಿಕೆ ನೀಡಲು Call SOS number ಟ್ಯಾಪ್ ಮಾಡಿ.","ಇದು ತಪ್ಪಾಗಿ ನಡೆದಿದ್ದರೆ Cancel ಟ್ಯಾಪ್ ಮಾಡಿ."],"ಫೋನ್ ಲಾಕ್ ಆಗಿದ್ದರೂ Emergency SOS ಕೆಲಸ ಮಾಡಬಹುದು."],
["ಫೋಟೋಗಳು ಮತ್ತು ಫೈಲ್‌ಗಳನ್ನು ನಿರ್ವಹಿಸುವುದು","ಅಗತ್ಯವಿಲ್ಲದ ಫೋಟೋಗಳನ್ನು ಅಳಿಸುವ ಮೂಲಕ ಫೋನ್‌ನಲ್ಲಿ ಜಾಗ ಖಾಲಿ ಮಾಡಬಹುದು.",["ನಿಮ್ಮ ಫೋಟೋಗಳನ್ನು ನೋಡಲು Gallery ಟ್ಯಾಪ್ ಮಾಡಿ.","ಫೋಟೋ ಆಯ್ಕೆ ಮಾಡಲು ಅದನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ.","Delete ಟ್ಯಾಪ್ ಮಾಡಿ."],"ಅಳಿಸಿದ ಫೋಟೋಗಳು ಸಾಮಾನ್ಯವಾಗಿ 30 ದಿನಗಳವರೆಗೆ Bin ನಲ್ಲಿ ಇರುತ್ತವೆ."],
["ಮೊಬೈಲ್ ಡೇಟಾ ಬಳಕೆ","ಮೊಬೈಲ್ ಡೇಟಾ ನಿಮ್ಮ ಪ್ಲಾನ್‌ನಿಂದ ಬಳಕೆಯಾಗುತ್ತದೆ. Wi-Fi ಹಾಗಲ್ಲ.",["ಮೊಬೈಲ್ ಡೇಟಾ ಆನ್ ಅಥವಾ ಆಫ್ ಮಾಡಲು Mobile data on/off ಟ್ಯಾಪ್ ಮಾಡಿ.","ಕಡಿಮೆ ಡೇಟಾ ಬಳಸಲು Data saver ಟ್ಯಾಪ್ ಮಾಡಿ.","ಬಳಸಿದ ಡೇಟಾವನ್ನು ನೋಡಲು Usage ಟ್ಯಾಪ್ ಮಾಡಿ."],"ಅಗತ್ಯವಿಲ್ಲದಾಗ ಮೊಬೈಲ್ ಡೇಟಾವನ್ನು ಆಫ್ ಮಾಡಿ."]
]
};

function getTutorial(i){
  const base=TUT[i];
  const translated=TUT_TEXT[lang]?.[i];
  if(!translated)return base;
  return [
    translated[0],
    translated[1],
    base[2].map((step,j)=>[
      translated[2][j]||step[0],
      step[1],
      step[2]
    ]),
    translated[3]
  ];
}
