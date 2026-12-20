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
