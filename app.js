'use strict';
(function () {
var STR = {
  'auth.sub': ['Sign up with a username and password. Your phone number stays private.', 'سجّل باسم مستخدم وكلمة سر. رقم هاتفك لا يظهر لأي شخص.'],
  'auth.username': ['Username', 'اسم المستخدم'],
  'auth.password': ['Password', 'كلمة السر'],
  'auth.login': ['Log in', 'دخول'],
  'auth.forgot': ['Forgot password?', 'نسيت كلمة السر؟'],
  'auth.name': ['Your display name', 'الاسم الذي سيظهر للآخرين'],
  'auth.usernameNew': ['Username (english, 3+ characters)', 'اسم المستخدم (بالإنجليزي، 3 حروف على الأقل)'],
  'auth.phone': ['Phone number (only the owner can see it)', 'رقم الهاتف (يظهر للمالك فقط)'],
  'auth.passwordNew': ['Password (8+ characters)', 'كلمة السر (8 حروف على الأقل)'],
  'auth.male': ['Male', 'ذكر'],
  'auth.female': ['Female', 'أنثى'],
  'auth.undisclosed': ['Prefer not to say', 'غير محدد'],
  'auth.signup': ['Create account', 'إنشاء حساب'],
  'auth.note': ['Free. Your phone number is stored privately and never shown to other users.', 'مجاني. رقم هاتفك محفوظ بشكل خاص ولا يظهر لأي مستخدم آخر.'],
  'auth.haveAccount': ['Already have an account?', 'هل لديك حساب؟'],
  'auth.noAccount': ['No account yet?', 'ليس لديك حساب؟'],
  'auth.toSignup': ['Sign up', 'إنشاء حساب'],
  'auth.toLogin': ['Log in', 'دخول'],
  'auth.recoveryTitle': ['Save your recovery code', 'احفظ كود الاستعادة'],
  'auth.recoveryBody': ['If you forget your password this code is the only way back in. There is no email reset.', 'لو نسيت كلمة السر، هذا الكود هو الطريقة الوحيدة للدخول إلى حسابك مرة أخرى. لا توجد استعادة عبر البريد الإلكتروني.'],
  'auth.recoveryCopy': ['Copy code', 'نسخ الكود'],
  'auth.recoveryDone': ['Saved it, done', 'حفظته'],
  'auth.resetTitle': ['Reset password', 'استعادة كلمة السر'],
  'auth.resetCode': ['Recovery code', 'كود الاستعادة'],
  'auth.resetNew': ['New password', 'كلمة سر جديدة'],
  'auth.resetGo': ['Change password', 'تغيير كلمة السر'],
  'nav.stories': ['Stories', 'القصص'],
  'nav.chats': ['Chats', 'المحادثات'],
  'nav.community': ['Community', 'المجتمع'],
  'nav.reels': ['Reels', 'الريلز'],
  'nav.me': ['Profile', 'حسابي'],
  'nav.contacts': ['Contacts', 'جهات الاتصال'],
  'nav.calls': ['Calls', 'المكالمات'],
  'chats.search': ['Search people by name or @username', 'بحث بالاسم أو اسم المستخدم'],
  'chats.emptyTitle': ['No chats yet', 'لا توجد محادثات بعد'],
  'chats.emptyBody': ['Search for someone above, or send them your link and start talking.', 'ابحث عن شخص في الأعلى، أو أرسل له رابطك وابدأ المحادثة.'],
  'contacts.search': ['Find someone to message', 'بحث عن شخص'],
  'contacts.emptyTitle': ['No contacts yet', 'لا توجد جهات اتصال بعد'],
  'contacts.emptyBody': ['Everyone you chat with shows up here.', 'ابحث عن شخص بالاسم أو باسم المستخدم وابدأ محادثة.'],
  'contacts.message': ['Message', 'رسالة'],
  'groups.new': ['New group', 'مجموعة جديدة'],
  'groups.name': ['Group name', 'اسم المجموعة'],
  'groups.members': ['Add people', 'إضافة أشخاص'],
  'groups.create': ['Create group', 'إنشاء المجموعة'],
  'groups.membersN': ['members', 'عضو'],
  'groups.add': ['Add people', 'إضافة أشخاص'],
  'groups.rename': ['Rename group', 'تغيير اسم المجموعة'],
  'groups.leave': ['Leave group', 'مغادرة المجموعة'],
  'groups.owner': ['Admin', 'أدمن'],
  'groups.onlyOwner': ['Only the owner can do this', 'هذا متاح للمالك فقط'],
  'groups.none': ['You are not in any group yet', 'لست عضوًا في أي مجموعة بعد'],
  'groups.noneSub': ['Create one from the + button at the top.', 'اعمل واحدة من زرار + فوق.'],
  'groups.needName': ['Give the group a name', 'اكتب اسم المجموعة'],
  'new.title': ['New', 'جديد'],
  'new.bcast': ['Broadcast list', 'قوايم البث'],
  'new.group': ['New group', 'مجموعة جديدة'],
  'new.chat': ['New chat', 'محادثة جديدة'],
  'stk.title': ['Stickers', 'الملصقات'],
  'stk.animated': ['Animated', 'متحركة'],
  'stk.static': ['Static', 'ثابتة'],
  'stk.search': ['Search stickers', 'بحث عن ملصق'],
  'stk.recent': ['Recent', 'الأخيرة'],
  'stk.empty': ['No stickers here yet', 'لا توجد ملصقات هنا بعد'],
  'admin.title': ['Admin panel', 'لوحة الأدمن'],
  'admin.users': ['People', 'المستخدمين'],
  'admin.reports': ['Reports', 'البلاغات'],
  'admin.noReports': ['No reports waiting', 'لا توجد بلاغات جديدة'],
  'admin.ban': ['Ban', 'حظر'],
  'admin.unban': ['Unban', 'فك الحظر'],
  'admin.delete': ['Delete account', 'حذف الحساب'],
  'admin.resolve': ['Done', 'تم'],
  'admin.hide': ['Hide post', 'إخفاء المنشور'],
  'admin.phone': ['Phone', 'الموبايل'],
  'admin.banned': ['Suspended', 'محظور'],
  'admin.confirm': ['Delete this account and all its messages? This cannot be undone.', 'حذف هذا الحساب وكل رسائله؟ لا يمكن التراجع.'],
  'admin.open': ['Admin panel', 'لوحة الأدمن'],
  'admin.messages': ['messages', 'رسالة'],
  'admin.openReports': ['open reports', 'بلاغ مفتوح'],
  'admin.noContent': ['(no text content)', '(لا يوجد نص)'],
  'admin.back': ['Back', 'رجوع'],
  'calls.title': ['Calls', 'المكالمات'],
  'calls.new': ['New call', 'مكالمة جديدة'],
  'calls.voice': ['Voice call', 'مكالمة صوتية'],
  'calls.video': ['Video call', 'مكالمة فيديو'],
  'calls.outgoing': ['Outgoing', 'صادرة'],
  'calls.incoming': ['Incoming', 'واردة'],
  'calls.missed': ['Missed', 'فائتة'],
  'calls.declined': ['Declined', 'مرفوضة'],
  'calls.cancelled': ['Cancelled', 'ملغية'],
  'calls.ringing': ['Calling...', 'جاري الاتصال...'],
  'calls.incomingTitle': ['Incoming call', 'مكالمة واردة'],
  'calls.accept': ['Accept', 'رد'],
  'calls.decline': ['Decline', 'رفض'],
  'calls.connecting': ['Connecting...', 'جاري الاتصال...'],
  'calls.live': ['Connected', 'متصل'],
  'calls.ended': ['Call ended', 'المكالمة انتهت'],
  'calls.noMedia': ['No camera or microphone access on this device.', 'لا يمكن الوصول إلى الكاميرا أو الميكروفون على هذا الجهاز.'],
  'calls.emptyBody2': ['Tap New call to ring someone. Calls connect directly between the two phones.', 'اضغط على مكالمة جديدة للاتصال بشخص. تتصل المكالمة مباشرة بين الهاتفين.'],
  'calls.pickTitle': ['Call someone', 'اختار جهة اتصال'],
  'calls.noOne': ['No contacts yet', 'لا توجد جهات اتصال بعد'],

  'calls.emptyTitle': ['No calls yet', 'لا توجد مكالمات بعد'],
  'calls.emptyBody': ['This app is free and runs on Cloudflare, which cannot carry live calls. Your call history will appear here if calling is added later.', 'سيظهر سجل مكالماتك هنا.'],
  'calls.videoBtn': ['Video', 'الفيديو'],
  'calls.flipBtn': ['Switch camera', 'تبديل الكاميرا'],
  'calls.spkBtn': ['Speaker', 'السماعة'],
  'calls.volBtn': ['Volume', 'الصوت'],
  'calls.volHighMsg': ['Sound is high', 'الصوت عالي'],
  'calls.volLowMsg': ['Sound is low', 'الصوت هادي'],
  'calls.noCam': ['No camera available on this device.', 'لا توجد كاميرا متاحة على الجهاز.'],
  'calls.oneCam': ['This device has only one camera.', 'هذا الجهاز به كاميرا واحدة فقط.'],
  'calls.routeOs': ['Your phone decides the audio output here.', 'الصوت بيتحول من زرار الصوت في الموبايل.'],
  'calls.routeNoDev': ['No other audio output found.', 'لا يوجد مخرج صوت آخر على الجهاز.'],
  'calls.volOs': ['Volume is controlled by your phone here.', 'مستوى الصوت بيتظبط من أزرار الموبايل.'],
  'community.girls': ['Girls', 'البنات'],
  'community.guys': ['Guys', 'الشباب'],
  'community.placeholder': ['Write something anonymously…', 'اكتب شيئًا بدون اسم…'],
  'community.post': ['Post', 'انشر'],
  'community.anonNote': ['Your name is never shown. Posts are text only.', 'لا يظهر اسمك أبدًا. المنشورات نصية فقط.'],
  'community.report': ['Report', 'بلّغ'],
  'community.emptyTitle': ['Nothing here yet', 'لا يوجد شيء هنا بعد'],
  'community.emptyBody': ['Be the first to post anonymously in this space.', 'كن أول واحد ينشر في القسم ده.'],
  'community.reported': ['Reported. The admin will review it.', 'وصل البلاغ. سيراجعه الأدمن.'],
  'community.yours': ['You', 'أنت'],
  'stories.add': ['Add story', 'إضافة قصة'],
  'stories.yourStory': ['Your story', 'قصتك'],
  'stories.emptyTitle': ['No stories yet', 'لا توجد قصص بعد'],
  'stories.emptyBody': ['Post a text or photo story. It disappears after 24 hours.', 'انشر قصة نصية أو صورة. تختفي بعد ٢٤ ساعة.'],
  'stories.newTitle': ['New story', 'قصة جديدة'],
  'stories.text': ['Text', 'نص'],
  'stories.photo': ['Photo', 'صورة'],
  'stories.post': ['Post story', 'انشر القصة'],
  'stories.viewers': ['viewers', 'مشاهد'],
  'stories.noViewers': ['No viewers yet', 'لا يوجد مشاهدون بعد'],
  'stories.viewer': ['viewer', 'مشاهد'],
  'stories.expires': ['Disappears in 24 hours', 'تختفي بعد ٢٤ ساعة'],
  'thread.placeholder': ['Message', 'اكتب رسالة…'],
  'thread.startTitle': ['Say hello', 'ابدأ المحادثة'],
  'thread.startBody': ['Send the first message, a photo or a voice note.', 'أرسل أول رسالة.'],
  'thread.typing': ['typing…', 'بيكتب…'],
  'thread.online': ['online', 'متصل الآن'],
  'thread.lastSeenNever': ['last seen hidden', 'آخر ظهور مخفي'],
  'thread.lastSeen': ['last seen ', 'آخر ظهور '],
  'thread.recording': ['Recording… tap send when you are done', 'جارٍ التسجيل… اضغط إرسال عند الانتهاء'],
  'thread.micBlocked': ['Microphone is blocked. Allow the microphone for this site in your browser settings, then try again.', 'الميكروفون محظور. اسمح للموقع باستخدام الميكروفون من إعدادات المتصفح ثم حاول مرة أخرى.'],
  'thread.tooShort': ['Too short, hold a moment longer', 'التسجيل قصير جدًا، استمر لحظة أطول'],
  'thread.audioBig': ['That recording is too long. Try a shorter one.', 'التسجيل طويل جدًا. جرّب تسجيلًا أقصر.'],
  'thread.cancel': ['Cancel recording', 'إلغاء التسجيل'],
  'thread.sendVoice': ['Send voice note', 'ابعت الرسالة الصوتية'],
  'thread.voice': ['Voice note', 'رسالة صوتية'],
  'thread.photo': ['Photo', 'صورة'],
  'thread.deletedByOther': ['Message deleted by the other side', 'حذف الطرف الآخر هذه الرسالة'],
  'thread.deletedByYou': ['You deleted this message', 'حذفت هذه الرسالة'],
  'thread.expires': ['Disappears soon', 'تختفي قريبًا'],
  'menu.title': ['Chat options', 'خيارات المحادثة'],
  'menu.color': ['Chat colour', 'لون المحادثة'],
  'menu.wall': ['Chat wallpaper', 'خلفية المحادثة'],
  'menu.vanish': ['Messages disappear after', 'تختفي الرسائل بعد'],
  'menu.off': ['Off', 'متوقف'],
  'menu.minute': ['1 minute', 'دقيقة'],
  'menu.hour': ['1 hour', 'ساعة'],
  'menu.day': ['1 day', 'يوم'],
  'menu.week': ['1 week', 'أسبوع'],
  'menu.pin': ['Lock with a PIN', 'قفل المحادثة برقم سري'],
  'menu.pinSub': ['The chat will not open without the PIN', 'لن تُفتح المحادثة بدون الرقم السري'],
  'menu.hide': ['Hide from chat list', 'إخفاء من القائمة'],
  'menu.hideSub': ['Find it under Hidden in your profile', 'تجدها في المحادثات المخفية داخل ملفك الشخصي'],
  'menu.block': ['Block this person', 'حظر هذا الشخص'],
  'menu.unblock': ['Unblock', 'إلغاء الحظر'],
  'menu.profile': ['Open profile', 'الملف الشخصي'],
  'menu.poll': ['Poll', 'استطلاع'],
  'menu.schedule': ['Scheduled message', 'رسالة مجدولة'],
  'menu.more': ['More', 'المزيد'],
  'menu.deleteAll': ['Delete for everyone', 'حذف للجميع'],
  'menu.deleteMe': ['Delete for me', 'حذف من عندي'],
  'menu.delNote': ['Delete for everyone removes it for both people. Delete for me hides it only on your side.', 'الحذف للجميع يمسح الرسالة عند الطرفين. الحذف من عندي يخفيها عندك فقط.'],
  'menu.report': ['Report message', 'إبلاغ عن الرسالة'],
  'menu.cancel': ['Cancel', 'إلغاء'],
  'common.loading': ['Loading…', 'جاري التحميل…'],
  'menu.document': ['Document', 'مستند'],
  'menu.fileTooBig': ['File too large for now. Keep it under 10 MB.', 'الملف أكبر من 10 ميجابايت.'],
  'menu.reply': ['Reply', 'رد'],
  'menu.forward': ['Forward', 'إعادة توجيه'],
  'menu.edit': ['Edit', 'تعديل'],
  'menu.editSave': ['Save', 'حفظ'],
  'menu.star': ['Star message', 'تمييز بنجمة'],
  'menu.unstar': ['Remove star', 'إزالة النجمة'],
  'msg.pin': ['Pin in chat', 'تثبيت في المحادثة'],
  'menu.unpin': ['Unpin', 'إلغاء التثبيت'],
  'menu.you': ['You', 'أنت'],
  'menu.starred': ['Starred messages', 'الرسائل المميزة بنجمة'],
  'menu.noStarred': ['No starred messages yet', 'لا توجد رسائل مميزة بعد'],
  'menu.forwardTo': ['Forward to', 'إعادة توجيه إلى'],
  'menu.pinned': ['Pinned', 'مثبتة'],
  'menu.message': ['Message', 'الرسالة'],
  'pin.title': ['Chat is locked', 'المحادثة مقفولة'],
  'pin.enter': ['Enter your PIN', 'اكتب الرقم السري'],
  'pin.open': ['Unlock', 'افتح'],
  'pin.setTitle': ['Set a PIN', 'اختار رقم سري'],
  'pin.pin': ['PIN (4 to 8 digits)', 'الرقم السري (من 4 لـ 8 أرقام)'],
  'pin.confirm': ['Repeat the PIN', 'اكتبه تاني'],
  'pin.save': ['Save', 'حفظ'],
  'pin.remove': ['Remove PIN', 'إلغاء القفل'],
  'pin.wrong': ['Wrong PIN', 'الرقم غلط'],
  'pin.min': ['At least 4 digits', '4 أرقام على الأقل'],
  'pin.match': ['The two PINs do not match', 'الرقمان غير متطابقين'],
  'pin.current': ['Enter the current PIN', 'اكتب الرقم السري الحالي'],
  'poll.title': ['New poll', 'استطلاع جديد'],
  'poll.question': ['Question', 'السؤال'],
  'poll.options': ['Options', 'الاختيارات'],
  'poll.option': ['Option', 'اختيار'],
  'poll.add': ['+ Add option', '+ إضافة اختيار'],
  'poll.send': ['Send poll', 'إرسال الاستطلاع'],
  'poll.votes': ['votes', 'صوت'],
  'poll.needQ': ['Write the question', 'اكتب السؤال'],
  'poll.needOpts': ['At least two options', 'لازم اختيارين على الأقل'],
  'sched.title': ['Scheduled message', 'رسالة مجدولة'],
  'sched.body': ['Message', 'الرسالة'],
  'sched.at': ['Send at', 'وقت الإرسال'],
  'sched.go': ['Schedule it', 'جدولة الرسالة'],
  'sched.note': ['It is delivered at that time as soon as either side opens the app.', 'تُرسل في هذا الوقت بمجرد أن يفتح أي منكما التطبيق.'],
  'sched.pending': ['Scheduled', 'مجدولة'],
  'sched.cancel': ['Cancel', 'إلغاء'],
  'sched.later': ['Pick a time at least a minute ahead', 'اختار وقت بعد دقيقة على الأقل'],
  'profile.privacy': ['Privacy', 'الخصوصية'],
  'profile.presence': ['Hide last seen and online', 'إخفاء آخر ظهور و«متصل الآن»'],
  'profile.presenceSub': ['Nobody knows you opened the app or when you were last on', 'محدش يعرف إنك فاتح التطبيق ولا آخر مرة ظهرت'],
  'profile.typing': ['Hide typing', 'إخفاء «بيكتب»'],
  'profile.typingSub': ['No typing indicator is sent', 'لا يُرسل مؤشر كتابة'],
  'profile.receipts': ['Hide your read marks', 'إخفاء علامات القراءة الخاصة بك'],
  'profile.receiptsSub': ['People you message will not see that you read', 'من ترسل له لن يرى أنك قرأت'],
  'profile.readsIn': ['Hide their read marks', 'إخفاء علامات قراءتهم'],
  'profile.readsInSub': ['You will not see when they read your messages', 'لن ترى أنهم قرأوا رسائلك'],
  'profile.storyView': ['Hide your story views', 'إخفاء مشاهداتك للقصص'],
  'profile.storyViewSub': ['Your name will not appear in the viewers list', 'اسمك لن يظهر في قائمة من شاهدوا القصة'],
  'profile.storyWho': ['Hide who viewed your story', 'إخفاء مين شاف استوريك'],
  'profile.storyWhoSub': ['You will not see who viewed your stories', 'لن ترى أسماء من شاهدوا قصصك'],
  'profile.privacyNote': ['Everything is visible by default, and every switch works on its own.', 'كل شيء ظاهر افتراضيًا، وكل خيار يعمل منفردًا.'],
  'profile.look': ['Appearance', 'شكل التطبيق'],
  'profile.theme': ['Chat theme', 'لون التطبيق'],
  'profile.themeSub': ['Colour used across the app', 'اللون المستخدم في التطبيق كله'],
  'theme.teal': ['Teal violet', 'تركواز بنفسجي'],
  'theme.blue': ['Blue cyan', 'أزرق سماوي'],
  'theme.sunset': ['Sunset', 'غروب الشمس'],
  'theme.emerald': ['Emerald', 'أخضر'],
  'theme.royal': ['Royal purple', 'بنفسجي'],
  'theme.rose': ['Rose', 'وردي'],
  'profile.dark': ['Dark mode', 'الوضع الليلي'],
  'profile.icon': ['App icon', 'أيقونة التطبيق'],
  'profile.iconNote': ['A new icon shows on the home screen after you remove and re-add the app.', 'تظهر الأيقونة الجديدة على الشاشة الرئيسية بعد حذف التطبيق وإضافته مرة أخرى.'],
  'profile.hiddenChats': ['Hidden chats', 'المحادثات المخفية'],
  'profile.showHidden': ['Show hidden chats', 'عرض المحادثات المخفية'],
  'profile.logout': ['Log out', 'تسجيل خروج'],
  'profile.editName': ['Edit name', 'تعديل الاسم'],
  'profile.editBio': ['Edit bio', 'تعديل السيرة الذاتية'],
  'profile.linkTitle': ['Your personal link', 'رابطك الشخصي'],
  'profile.linkNote': ['Anyone who opens it can start a chat with you.', 'أي شخص يفتحه يمكنه بدء محادثة معك.'],
  'profile.copy': ['Copy', 'نسخ'],
  'profile.copied': ['Copied', 'تم النسخ'],
  'profile.saved': ['Saved', 'تم الحفظ'],
  'profile.myProfile': ['My profile', 'الملف الشخصي'],
  'profile.noBio': ['No bio yet', 'لا توجد سيرة ذاتية بعد'],
  'search.placeholder': ['Search chats, people, messages, reels and posts', 'ابحث في المحادثات والناس والرسايل والريلز والمنشورات'],
  'search.hint': ['Type at least two letters.', 'اكتب حرفين على الأقل.'],
  'search.empty': ['No message contains that word.', 'لا توجد رسالة تحتوي على هذه الكلمة.'],
  'search.you': ['You: ', 'أنت: '],
  'search.people': ['People', 'الناس'],
  'search.messages': ['Messages', 'الرسايل'],
  'common.now': ['now', 'الآن'],
  'common.yesterday': ['Yesterday', 'أمس'],
  'common.today': ['Today', 'اليوم'],
  'common.min': ['m', 'د'],
  'common.locked': ['Locked chat', 'محادثة مقفولة'],
  'common.blockedBy': ['Not reachable', 'غير متاح'],
  'common.blockedMe': ['You blocked', 'محظور منك'],
  'common.net': ['Connection lost, try again', 'النت فصل، جرب تاني'],
  'common.error': ['Something went wrong', 'حدث خطأ'],
  'common.me': ['Me', 'أنا'],
  'blocked.other': ['You cannot reach this person.', 'لا يمكنك الوصول إلى هذا الشخص.'],
  'blocked.self': ['You blocked this person.', 'لقد حظرت هذا الشخص.'],
  'blocked.unblock': ['Unblock', 'إلغاء الحظر'],
  'blocked.sendFail': ['You cannot reach this person.', 'لا يمكنك الوصول إلى هذا الشخص.'],
  'blocked.selfFail': ['You blocked this person. Unblock first.', 'لقد حظرت هذا الشخص. ألغِ الحظر أولًا.'],
  'blocked.done': ['Blocked', 'تم الحظر'],
  'blocked.removed': ['Block removed', 'تم إلغاء الحظر'],
  'report.done': ['Report sent. The admin will review it.', 'وصل البلاغ. سيراجعه الأدمن.'],
  'profile.report': ['Report profile', 'إبلاغ عن الملف الشخصي'],
  'lang.other': ['العربية', 'English']
};
var LANG = 'ar';
try { var _lc = localStorage.getItem('kc_lang_choice'); if (_lc === 'en' || _lc === 'ar') LANG = _lc; } catch (e) { LANG = 'ar'; }
function t(k) { var e = STR[k]; if (!e) return k; return LANG === 'ar' ? (e[1] || e[0]) : e[0]; }
function lang() { return LANG; }
function S(k) { return (ME && ME.settings && ME.settings[k]) || ''; }

var CFG = { name: 'Chat', nameEn: 'Chat', theme: '#0d9488', bg: '#0f766e' };
var ME = null, CHATS = [], CUR = null, LAST_ID = 0, POLLT = null, UNREAD = 0, TARGET = '', THREADSEQ = 0;
var DEV = (function () { try { var d = localStorage.getItem('kc_dev'); if (!d) { d = 'd' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36); localStorage.setItem('kc_dev', d); } return d; } catch (e) { return 'dx'; } })();
var UNLOCK = {}, AUDIO = null, REC = null, RECCH = [], RECT0 = 0, RECTIMER = null, FILEMODE = 'photo';
var DATA_SAVER = false;
var LAST_TYPING = 0, HIDDEN_SHOWN = false, ME_PROFILE = null, MSG_MAP = {}, REC_SEND = false;
var MN = { open: false, q: '', start: -1 };
function mnMembers() {
  var g = CUR && CUR.data && CUR.data.group;
  return (g && g.members) ? g.members : [];
}
function mnClose() {
  MN.open = false; MN.start = -1;
  var b = $('mnBar'); if (b) { b.classList.add('hidden'); b.innerHTML = ''; }
}
function mnPaint(list) {
  var b = $('mnBar'); if (!b) return;
  if (!list.length) { mnClose(); return; }
  var ar = LANG === 'ar';
  var h = '<div class="mnhint">' + E(ar ? 'أشِر إلى عضو' : 'Mention a member') + '</div>';
  for (var i = 0; i < list.length; i++) {
    var u = list[i];
    h += '<button class="mnitem" data-mn="' + E(u.username) + '">' + avHTML(u.name, u.username, u.avatar_id, 'xs') +
      '<span class="mnnm">' + E(u.name || u.username) + '<i dir="ltr">@' + E(u.username) + '</i></span></button>';
  }
  b.innerHTML = h;
  b.classList.remove('hidden');
  MN.open = true;
  var bs = b.querySelectorAll('[data-mn]');
  for (var j = 0; j < bs.length; j++) bs[j].onclick = function () { mnInsert(this.getAttribute('data-mn')); };
}
function mnCheck() {
  var el = $('msgInput');
  if (!el || !CUR || CUR.type !== 'group') { mnClose(); return; }
  var caret = el.selectionStart || 0;
  var before = el.value.slice(0, caret);
  var at = before.lastIndexOf('@');
  if (at < 0) { mnClose(); return; }
  var token = before.slice(at + 1);
  if (/\s/.test(token) || token.length > 20) { mnClose(); return; }
  MN.start = at; MN.q = token.toLowerCase();
  var list = mnMembers().filter(function (u) {
    if (!u || !u.username) return false;
    if (u.username === (ME && ME.username)) return false;
    if (!MN.q) return true;
    return (u.username || '').toLowerCase().indexOf(MN.q) === 0 || String(u.name || '').toLowerCase().indexOf(MN.q) >= 0;
  }).slice(0, 6);
  mnPaint(list);
}
function mnInsert(un) {
  var el = $('msgInput'); if (!el || MN.start < 0) { mnClose(); return; }
  var caret = el.selectionStart || 0;
  var v = el.value;
  var out = v.slice(0, MN.start) + '@' + un + ' ' + v.slice(caret);
  el.value = out;
  var pos = MN.start + un.length + 2;
  try { el.setSelectionRange(pos, pos); } catch (e) {}
  mnClose();
  el.style.height = 'auto'; el.style.height = Math.min(144, el.scrollHeight) + 'px';
  mainMode();
  el.focus();
}
function mainMode() {
  var v = ($('msgInput') && $('msgInput').value || '').trim();
  var b = $('btnMain'); if (!b) return;
  if (v) { b.innerHTML = IC.send(20); b.setAttribute('data-mode', 'send'); }
  else { b.innerHTML = IC.mic(21); b.setAttribute('data-mode', 'mic'); }
}
var THEME = 'teal';
var STK = { data: null, cat: 'funny', kind: 'animated', q: '', recent: [] };
try { STK.recent = JSON.parse(localStorage.getItem('kc_stk_recent') || '[]'); } catch (e) { STK.recent = []; }
var THEMES6 = [['teal', 'theme.teal'], ['blue', 'theme.blue'], ['sunset', 'theme.sunset'], ['emerald', 'theme.emerald'], ['royal', 'theme.royal'], ['rose', 'theme.rose']];
function applyTheme(th) {
  THEME = th || 'teal';
  document.body.setAttribute('data-theme', THEME);
}
var GROUPS = [];
var CHATTAB = 'all';
var ARCHIVED_N = 0;
var UNREAD_DIV = 0;
var TOBOT_N = 0;
var FILTERS = [];
try { FILTERS = JSON.parse(localStorage.getItem('kc_filters') || '[]'); } catch (e) { FILTERS = []; }
var COMM_SPACE = 'all', STORIES = { mine: [], others: [], viewers: [], bgs: [] }, STORY_VIEW = null;
var STORY_RING = {};
function rebuildRings() {
  STORY_RING = {};
  var i;
  for (i = 0; i < (STORIES.others || []).length; i++) STORY_RING[STORIES.others[i].user.username] = 1;
  if (ME && (STORIES.mine || []).length) STORY_RING[ME.username] = 1;
}
function openHighlight(h, ownerName, ownerUser) {
  STORY_VIEW = { list: [h], i: 0, own: true, hl: true, timer: null, name: ownerName || (ME && ME.name) || '', username: ownerUser || (ME && ME.username) || '', avatar_id: 0 };
  $('storyView').className = 'storyview on';
  if (!POPPING) layerPush('story', function () { if (STORY_VIEW) clearTimeout(STORY_VIEW.timer); STORY_VIEW = null; $('storyView').className = 'storyview'; });
  paintStory();
}
function fillHighlights(elId, username) {
  api('/api/highlight' + (username ? ('?u=' + encodeURIComponent(username)) : '')).then(function (r) {
    var box = document.getElementById(elId);
    if (!box || !r.ok) return;
    var list = r.d.highlights || [];
    var mine = !!r.d.is_me;
    if (!list.length && !mine) { box.innerHTML = ''; box.style.display = 'none'; return; }
    box.style.display = 'block';
    var ar = LANG === 'ar';
    var h = '<div class="hlsect">' + E(ar ? 'هايلايتس' : 'Highlights') + '</div><div class="hlrow">';
    if (mine) h += '<button class="hlitem" data-hladd="1"><span class="hlring hlad">' + F('<path d="M12 5v14M5 12h14"/>', 24) + '</span><small>' + E(ar ? 'إضافة' : 'Add') + '</small></button>';
    for (var i = 0; i < list.length; i++) {
      var x = list[i];
      h += '<div class="hlcell"><button class="hlitem" data-hl="' + i + '"><span class="hlring">' +
        (x.kind === 'photo' && x.media_id ? '<img src="' + photoURL(x.media_id) + '" alt="">' : '<span class="hltext" style="background:' + E(x.bg || '#0d9488') + '">' + E((x.body || '·').slice(0, 2)) + '</span>') +
        '</span><small>' + E(ago(x.created_at)) + '</small></button>' +
        (mine ? '<button class="hldel" data-hldel="' + x.id + '" aria-label="حذف">' + F('<path d="M6 6l12 12M18 6 6 18"/>', 12) + '</button>' : '') + '</div>';
    }
    h += '</div>';
    box.innerHTML = h;
    var bs = box.querySelectorAll('[data-hl]');
    for (var j = 0; j < bs.length; j++) {
      bs[j].onclick = function () {
        var it = list[Number(this.getAttribute('data-hl'))];
        openHighlight(it, username ? null : (ME && ME.name), username || (ME && ME.username));
      };
    }
    var ad = box.querySelector('[data-hladd]');
    if (ad) ad.onclick = function () { hlAddSheet(); };
    var ds = box.querySelectorAll('[data-hldel]');
    for (var k = 0; k < ds.length; k++) {
      ds[k].onclick = function (ev) {
        ev.stopPropagation();
        hlDeleteAsk(Number(this.getAttribute('data-hldel')));
      };
    }
  });
}
function hlRefreshAll() {
  fillHighlights('pHL', null);
  if (ME) fillHighlights('uHL', ME.username);
}
function hlDeleteAsk(hid) {
  if (!hid) return;
  var ar = LANG === 'ar';
  var h = sheetHead(ar ? 'حذف الهايلايت' : 'Delete highlight');
  h += '<p class="snote">' + E(ar ? 'سيُزال من ملفك الشخصي، ولن تتأثر القصة الأصلية.' : 'It is removed from your profile. The original story is untouched.') + '</p>';
  h += '<div class="shlist"><button id="hlDel" class="danger">' + IC.trash(18) + '<span>' + E(ar ? 'حذف' : 'Delete') + '</span></button></div>';
  openSheet(h); bindSheetClose();
  $('hlDel').onclick = function () {
    api('/api/highlight', { action: 'remove', id: hid }).then(function (r) {
      closeSheet();
      if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
      toast(ar ? 'تم حذف الهايلايت' : 'Highlight deleted');
      hlRefreshAll();
    });
  };
}
function hlAddSheet() {
  var ar = LANG === 'ar';
  api('/api/stories').then(function (r) {
    var mine = (r.ok && r.d && r.d.mine) ? r.d.mine : [];
    var h = sheetHead(ar ? 'إضافة هايلايت' : 'Add highlight');
    if (!mine.length) {
      h += '<p class="snote">' + E(ar ? 'لا توجد قصص منشورة لديك الآن. انشر قصة أولًا ثم احفظها هنا.' : 'You have no active stories right now. Post a story first.') + '</p>';
      openSheet(h); bindSheetClose();
      return;
    }
    h += '<div class="hlpick">';
    for (var i = 0; i < mine.length; i++) {
      var x = mine[i];
      h += '<button class="hlpk" data-pick="' + x.id + '">' +
        (x.kind === 'photo' && x.media_id ? '<img src="' + photoURL(x.media_id) + '" alt="">' : '<span style="background:' + E(x.bg || '#0d9488') + '">' + E((x.body || '·').slice(0, 3)) + '</span>') +
        '</button>';
    }
    h += '</div>';
    openSheet(h); bindSheetClose();
    var bs = document.querySelectorAll('[data-pick]');
    for (var j = 0; j < bs.length; j++) {
      bs[j].onclick = function () {
        var sid = Number(this.getAttribute('data-pick'));
        api('/api/highlight', { story_id: sid }).then(function (r2) {
          closeSheet();
          if (!r2.ok) { toast((r2.d && r2.d.message) || t('common.error')); return; }
          toast(r2.d && r2.d.already ? (ar ? 'القصة محفوظة بالفعل' : 'Already saved') : (ar ? 'تمت الإضافة للهايلايتس' : 'Added to highlights'));
          hlRefreshAll();
        });
      };
    }
  });
}
/* ---------- long-press on a profile photo ---------- */
function avMenu(un, name, avId) {
  if (!un) return;
  var ar = LANG === 'ar';
  api('/api/stories').then(function (r) {
    var has = false;
    try {
      if (ME && un === ME.username) has = !!(r.d && (r.d.mine || []).length);
      else has = !!((r.d && r.d.others) || []).some(function (x) { return x.user && x.user.username === un; });
    } catch (e) { has = !!STORY_RING[un]; }
    var h = sheetHead(ar ? 'صورة الملف الشخصي' : 'Profile photo');
    h += '<div class="sbody">';
    h += '<div class="avmhead">' + avHTML(name, un, avId, 'lg') + '<div class="avmwho"><b>' + E(name) + '</b><small>' + unameHTML(un) + '</small></div></div>';
    h += '<button class="avm" id="avmStory"' + (has ? '' : ' disabled') + '>' + IC.play(20) + '<span>' + E(ar ? 'عرض الحالة' : 'View status') + '</span>' + (has ? '' : '<small>' + E(ar ? 'لا توجد حالة' : 'No status') + '</small>') + '</button>';
    h += '<button class="avm" id="avmPhoto">' + IC.user(20) + '<span>' + E(ar ? 'عرض صورة الملف الشخصي' : 'View profile photo') + '</span></button>';
    h += '</div>';
    openSheet(h); bindSheetClose();
    var sb = $('avmStory');
    if (sb && has) sb.onclick = function () { closeSheet(); openStoryByUsername(un); };
    var pb2 = $('avmPhoto');
    if (pb2) pb2.onclick = function () { closeSheet(); openPhotoBig(avId, name, un); };
  });
}
function openPhotoBig(avId, name, un) {
  var d = document.createElement('div');
  d.className = 'bigview';
  d.innerHTML = '<button class="bigx" id="bigX">×</button>' +
    (avId ? '<img class="bigimg" id="bigImg" src="' + photoURL(avId) + '" alt="" onerror="this.outerHTML=\'<div class=&quot;bigini&quot; style=&quot;background:' + colOf(un || name) + '&quot;>' + E((name || '?').slice(0, 1)) + '</div>\'">' : '<div class="bigini" style="background:' + colOf(un || name) + '">' + E((name || '?').slice(0, 1)) + '</div>') +
    '<div class="bigname"><b>' + E(name || '') + '</b><small>' + unameHTML(un || '') + '</small></div>';
  document.body.appendChild(d);
  d.onclick = function (e) { if (e.target === d || (e.target && e.target.id === 'bigX')) d.remove(); };
}
var AVLP = null;
function avLPStart(e) {
  var el = e.target && e.target.closest ? e.target.closest('[data-avu]') : null;
  if (!el) return;
  var un = el.getAttribute('data-avu');
  if (!un) return;
  clearTimeout(AVLP);
  AVLP = setTimeout(function () {
    if (navigator.vibrate) { try { navigator.vibrate(12); } catch (er) {} }
    avMenu(un, el.getAttribute('data-avn') || '', Number(el.getAttribute('data-avi') || 0));
  }, 520);
}
function avLPEnd() { clearTimeout(AVLP); }
document.addEventListener('touchstart', avLPStart, { passive: true });
document.addEventListener('touchend', avLPEnd);
document.addEventListener('touchmove', avLPEnd);
document.addEventListener('mousedown', avLPStart);
document.addEventListener('mouseup', avLPEnd);
document.addEventListener('contextmenu', function (e) {
  if (e.target && e.target.closest && e.target.closest('[data-avu]')) e.preventDefault();
});

function openStoryByUsername(un) {
  if (!un) return;
  if (ME && un === ME.username) { openStoryView('mine'); return; }
  for (var i = 0; i < (STORIES.others || []).length; i++) {
    if (STORIES.others[i].user.username === un) { openStoryView(i); return; }
  }
  loadStories();
}

var THEMES = { '': '#0d9488', teal: '#0d9488', violet: '#7c3aed', sunset: '#f97316', ocean: '#2563eb', rose: '#e11d48', midnight: '#334155' };
var THEME_KEYS = [['teal', '#0d9488'], ['violet', '#7c3aed'], ['sunset', '#f97316'], ['ocean', '#2563eb'], ['rose', '#e11d48'], ['midnight', '#334155']];
var WALLS = { '': 'linear-gradient(180deg,#eef3f2,#e6efed)', paper: 'linear-gradient(180deg,#fbf7ef,#f3ece0)', mint: 'linear-gradient(180deg,#eafaf3,#dcf5ea)', sky: 'linear-gradient(180deg,#eaf4ff,#dceafd)', sand: 'linear-gradient(180deg,#fdf1e3,#f6e3cb)', night: 'linear-gradient(180deg,#12211f,#0b1413)',
  petal: 'radial-gradient(circle at 14% 16%, rgba(244,114,182,.28) 0 5px, transparent 6px) 0 0/48px 48px, radial-gradient(circle at 66% 62%, rgba(251,113,133,.22) 0 4px, transparent 5px) 0 0/48px 48px, linear-gradient(180deg,#fff2f7,#ffe4ee)',
  lavender: 'radial-gradient(circle at 72% 28%, rgba(167,139,250,.26) 0 7px, transparent 8px) 0 0/62px 62px, radial-gradient(circle at 26% 78%, rgba(196,181,253,.3) 0 5px, transparent 6px) 0 0/62px 62px, linear-gradient(180deg,#f7f2ff,#eee6ff)',
  gold: 'repeating-linear-gradient(135deg, rgba(197,155,64,.18) 0 2px, rgba(197,155,64,0) 2px 15px), linear-gradient(180deg,#fdf7ea,#f7eed8)',
  graphite: 'repeating-linear-gradient(135deg, rgba(255,255,255,.055) 0 2px, rgba(255,255,255,0) 2px 17px), linear-gradient(180deg,#23272f,#111419)',
  navygrid: 'repeating-linear-gradient(0deg, rgba(255,255,255,.05) 0 1px, rgba(255,255,255,0) 1px 24px), repeating-linear-gradient(90deg, rgba(255,255,255,.05) 0 1px, rgba(255,255,255,0) 1px 24px), linear-gradient(180deg,#12203c,#0a1326)',
  wood: 'repeating-linear-gradient(90deg, rgba(90,52,20,.12) 0 3px, rgba(255,255,255,0) 3px 12px), linear-gradient(180deg,#caa377,#a87f52)' };
var WALLS_EXTRA = {
  sea: 'linear-gradient(180deg,#dff1fb,#bfe3f7)',
  forest: 'linear-gradient(180deg,#e4f3e6,#cfe8d4)',
  sunrise: 'linear-gradient(180deg,#ffeede,#ffd9c2)',
  desert: 'linear-gradient(180deg,#f7ead6,#efd9bb)',
  dots: 'radial-gradient(circle at 50% 50%, rgba(17,24,39,.10) 0 2px, transparent 3px) 0 0/26px 26px, linear-gradient(180deg,#f7f8fb,#eef0f6)',
  stripes: 'repeating-linear-gradient(45deg, rgba(17,24,39,.06) 0 8px, rgba(17,24,39,0) 8px 18px), linear-gradient(180deg,#faf7ff,#f0ecfb)',
  checks: 'repeating-linear-gradient(0deg, rgba(15,118,110,.08) 0 14px, transparent 14px 28px), repeating-linear-gradient(90deg, rgba(15,118,110,.08) 0 14px, transparent 14px 28px), linear-gradient(180deg,#f4fbfa,#e6f5f3)',
  bubbles: 'radial-gradient(circle at 18% 22%, rgba(124,58,237,.14) 0 9px, transparent 10px) 0 0/58px 58px, radial-gradient(circle at 70% 66%, rgba(14,165,233,.14) 0 7px, transparent 8px) 0 0/58px 58px, linear-gradient(180deg,#f7f5ff,#eef2ff)'
};
for (var _wk in WALLS_EXTRA) WALLS[_wk] = WALLS_EXTRA[_wk];
var WALL_KEYS = [['', 'wall.default'], ['paper', 'wall.paper'], ['mint', 'wall.mint'], ['sky', 'wall.sky'], ['sand', 'wall.sand'], ['night', 'wall.night']];
var WALL_PACKS = [
  { t: ['Soft set', 'باقة ناعمة'], keys: ['petal', 'lavender', 'gold'] },
  { t: ['Bold set', 'باقة قوية'], keys: ['graphite', 'navygrid', 'wood'] },
  { t: ['Nature', 'طبيعة'], keys: ['sea', 'forest', 'sunrise', 'desert'] },
  { t: ['Patterns', 'نقوش'], keys: ['dots', 'stripes', 'checks', 'bubbles'] }
];

function $(id) { return document.getElementById(id); }
function cacheGet(k) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
function cacheSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
function E(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function F(d, s, extra) { return '<svg viewBox="0 0 24 24" width="' + (s || 22) + '" height="' + (s || 22) + '" fill="currentColor" ' + (extra || '') + '>' + d + '</svg>'; }
function ST(d, s, w) { return '<svg viewBox="0 0 24 24" width="' + (s || 22) + '" height="' + (s || 22) + '" fill="none" stroke="currentColor" stroke-width="' + (w || 2.3) + '" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>'; }
var IC = {
  gear: function (s) { return F('<circle cx="12" cy="12" r="3.2"/><path d="M12 2.6v2.2M12 19.2v2.2M4.4 12H2.2M21.8 12h-2.2M6.6 6.6 5 5M19 19l-1.6-1.6M17.4 6.6 19 5M5 19l1.6-1.6"/>', s); },
  pencil: function (s) { return F('<path d="M4 20.4l4.6-1 9.8-9.8-3.6-3.6L5 15.8l-1 4.6Zm12-13.4 1.6-1.6a1.6 1.6 0 0 1 2.3 0l1.3 1.3a1.6 1.6 0 0 1 0 2.3L19.6 10.6 16 7Z"/>', s); },
  briefcase: function (s) { return F('<path d="M9 4.2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.2h2.6A2.4 2.4 0 0 1 20 7.8v2.4H4V7.8a2.4 2.4 0 0 1 2.4-2.4H9V4.2Zm2 1.2h2V4.2h-2v1.2Z"/><path d="M4 11.6h6.4v1.4a1.6 1.6 0 0 0 1.6 1.6h0a1.6 1.6 0 0 0 1.6-1.6v-1.4H20v5.2a2.4 2.4 0 0 1-2.4 2.4H6.4A2.4 2.4 0 0 1 4 16.8v-5.2Z"/>', s); },
  sparkle: function (s) { return F('<path d="M12 2.4l1.9 5.3 5.3 1.9-5.3 1.9L12 16.8l-1.9-5.3L4.8 9.6l5.3-1.9L12 2.4Z"/><path d="M18.4 14.6l.9 2.5 2.5.9-2.5.9-.9 2.5-.9-2.5-2.5-.9 2.5-.9.9-2.5Z" opacity=".65"/>', s); },
  question: function (s) { return F('<path d="M12 2.2a9.8 9.8 0 1 0 0 19.6 9.8 9.8 0 0 0 0-19.6Zm.1 15.1a1.4 1.4 0 1 1 0-2.8 1.4 1.4 0 0 1 0 2.8Zm1.9-5.4c-.8.6-1.1 1-1.1 1.8a1.1 1.1 0 0 1-2.2 0c0-1.6.7-2.4 1.9-3.2.9-.6 1.2-1 1.2-1.7a1.8 1.8 0 0 0-3.5-.4 1.1 1.1 0 1 1-2.1-.6 4 4 0 0 1 7.7 1c0 1.5-.8 2.4-1.9 3.1Z"/>', s); },
  laptop: function (s) { return F('<path d="M6 4.6h12a2 2 0 0 1 2 2v8.2H4V6.6a2 2 0 0 1 2-2Z" opacity=".55"/><path d="M2.4 16.2h19.2a1.4 1.4 0 0 1 0 2.8H2.4a1.4 1.4 0 0 1 0-2.8Z"/>', s); },
  link: function (s) { return ST('<path d="M10.4 13.6a4.2 4.2 0 0 1 0-5.9l2.3-2.3a4.2 4.2 0 0 1 5.9 5.9l-1.2 1.2"/><path d="M13.6 10.4a4.2 4.2 0 0 1 0 5.9l-2.3 2.3a4.2 4.2 0 0 1-5.9-5.9l1.2-1.2"/>', s, 2); },
  copy: function (s) { return ST('<rect x="9" y="9" width="11" height="11" rx="2.6"/><path d="M15 6.4A2.4 2.4 0 0 0 12.6 4H6.4A2.4 2.4 0 0 0 4 6.4v6.2A2.4 2.4 0 0 0 6.4 15"/>', s, 2); },
  flag: function (s) { return F('<path d="M5.4 2.6a1.2 1.2 0 0 1 1.2 1.2v.3h10.9c.9 0 1.4 1 .9 1.7l-2 2.8 2 2.8c.5.7 0 1.7-.9 1.7H6.6v7.1a1.2 1.2 0 0 1-2.4 0V3.8a1.2 1.2 0 0 1 1.2-1.2Z"/>', s); },
  chat: function (s) { return F('<path d="M12 3.1c-5 0-9 3.6-9 8 0 2.2.9 4.1 2.4 5.5-.1 1-.5 2-1.2 2.9-.2.3 0 .7.4.7 1.7-.1 3.1-.6 4.2-1.4 1 .3 2.1.4 3.2.4 5 0 9-3.6 9-8s-4-8.1-9-8.1Z"/>', s); },
  search: function (s) { return F('<path fill-rule="evenodd" clip-rule="evenodd" d="M10.7 2.9a7.8 7.8 0 1 0 4.7 14l3.3 3.3a1.4 1.4 0 0 0 2-2l-3.3-3.3a7.8 7.8 0 0 0-6.7-12Zm0 2.7a5.1 5.1 0 1 1 0 10.2 5.1 5.1 0 0 1 0-10.2Z"/>', s); },
  user: function (s) { return F('<path d="M12 3.2a4.2 4.2 0 1 0 0 8.4 4.2 4.2 0 0 0 0-8.4Z"/><path d="M12 13.1c-4.3 0-7.8 2.4-7.8 5.3 0 .9.7 1.7 1.6 1.7h12.4c.9 0 1.6-.8 1.6-1.7 0-2.9-3.5-5.3-7.8-5.3Z"/>', s); },
  people: function (s) { return F('<path d="M8.6 4.2a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8Z"/><path d="M8.6 12.2c-3.5 0-6.3 2-6.3 4.4 0 .8.6 1.4 1.3 1.4h10c.7 0 1.3-.6 1.3-1.4 0-2.4-2.8-4.4-6.3-4.4Z"/><path d="M16.2 5.2a2.9 2.9 0 1 0 0 5.8 2.9 2.9 0 0 0 0-5.8Z" opacity=".55"/><path d="M16.6 12.4c2.7.2 4.8 1.9 4.8 4.2 0 .8-.6 1.4-1.3 1.4h-4.3c.3-.5.4-1 .4-1.6 0-1.6-.6-2.9-1.7-3.9.7-.1 1.4-.1 2.1-.1Z" opacity=".55"/>', s); },
  sticker: function (s) { return F('<path d="M12 2.6a9.4 9.4 0 1 0 6.9 15.8l-7.3-7.3a1.2 1.2 0 0 1-.3-1.2l1.6-6.6c.1-.4.5-.7.9-.7H12Z" opacity=".55"/><path d="M12 2.6a9.4 9.4 0 1 0 6.9 15.8h-4.4a2.5 2.5 0 0 1-2.5-2.5V2.6Z"/>', s); },
  moon: function (s) { return F('<path d="M20.6 14.2A8.6 8.6 0 0 1 9.8 3.4a8.9 8.9 0 1 0 10.8 10.8Z"/>', s); },
  sun: function (s) { return F('<circle cx="12" cy="12" r="4.4"/><path d="M11 2.6a1 1 0 0 1 2 0v1.6a1 1 0 0 1-2 0V2.6Zm0 17.2a1 1 0 0 1 2 0v1.6a1 1 0 0 1-2 0v-1.6ZM2.6 11a1 1 0 0 1 0 2H1a1 1 0 0 1 0-2h1.6Zm20.4 0a1 1 0 0 1 0 2h-1.6a1 1 0 0 1 0-2H23ZM4.7 3.7a1 1 0 0 1 1.4 0l1.1 1.1a1 1 0 1 1-1.4 1.4L4.7 5.1a1 1 0 0 1 0-1.4Zm13.1 13.1a1 1 0 0 1 1.4 0l1.1 1.1a1 1 0 0 1-1.4 1.4l-1.1-1.1a1 1 0 0 1 0-1.4Zm2.5-13.1a1 1 0 0 1 0 1.4l-1.1 1.1a1 1 0 1 1-1.4-1.4l1.1-1.1a1 1 0 0 1 1.4 0ZM7.2 16.8a1 1 0 0 1 0 1.4l-1.1 1.1a1 1 0 0 1-1.4-1.4l1.1-1.1a1 1 0 0 1 1.4 0Z"/>', s); },
  back: function (s) { return ST('<path d="M15 4.5 7.5 12 15 19.5"/>', s, 2.6).replace('<svg', '<svg class="bico"'); },
  send: function (s) { return F('<path d="M20.9 2.9 2.7 9.9c-.8.3-.8 1.4 0 1.7l6.3 2.4 2.4 6.3c.3.8 1.4.8 1.7 0l7-18.2c.2-.6-.4-1.2-1.2-1.2Z"/>', s); },
  image: function (s) { return F('<path fill-rule="evenodd" clip-rule="evenodd" d="M9.2 4.4a2 2 0 0 1 1.7-1h2.2a2 2 0 0 1 1.7 1l.7 1.1h3.1a3 3 0 0 1 3 3v8.7a3 3 0 0 1-3 3H5.4a3 3 0 0 1-3-3V8.5a3 3 0 0 1 3-3h3.1l.7-1.1ZM12 8.8a3.9 3.9 0 1 0 0 7.8 3.9 3.9 0 0 0 0-7.8Z"/>', s); },
  cam: function (s) { s = s || 24; return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M4.3 7.7h2.2l1.3-1.9a1.5 1.5 0 0 1 1.2-.6h6a1.5 1.5 0 0 1 1.2.6l1.3 1.9h2.2A1.7 1.7 0 0 1 21.4 9.4v8.2a1.7 1.7 0 0 1-1.7 1.7H4.3a1.7 1.7 0 0 1-1.7-1.7V9.4a1.7 1.7 0 0 1 1.7-1.7Z"/><circle cx="12" cy="13.4" r="3.4"/></svg>'; },
  video: function (s) { return F('<path d="M4.6 6.4h9.1a2.1 2.1 0 0 1 2.1 2.1v1.3l3.3-2.1a1 1 0 0 1 1.5.9v7a1 1 0 0 1-1.5.9l-3.3-2.1v1.3a2.1 2.1 0 0 1-2.1 2.1H4.6a2.1 2.1 0 0 1-2.1-2.1V8.5a2.1 2.1 0 0 1 2.1-2.1Z"/>', s); },
  camFlip: function (s) { s = s || 24; return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" style="fill:none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.6 12a8.6 8.6 0 1 1-2.7-6.2"/><path d="M21 3.2v5.1h-5.1"/></svg>'; },
  speaker: function (s) { return F('<path d="M11.4 4.1a1 1 0 0 1 1.6.8v14.2a1 1 0 0 1-1.6.8L6.6 16.1H3.6A1.6 1.6 0 0 1 2 14.5V9.5a1.6 1.6 0 0 1 1.6-1.6h3l4.8-3.8Z"/><path d="M16.3 8.4a5.2 5.2 0 0 1 0 7.2" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><path d="M19.4 5.3a9.6 9.6 0 0 1 0 13.4" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>', s); },
  volHigh: function (s) { return F('<rect x="3.4" y="12.6" width="4.2" height="7.4" rx="1.7"/><rect x="9.9" y="8.6" width="4.2" height="11.4" rx="1.7"/><rect x="16.4" y="4.6" width="4.2" height="15.4" rx="1.7"/>', s); },
  volLow: function (s) { return F('<rect x="3.4" y="12.6" width="4.2" height="7.4" rx="1.7"/><rect x="9.9" y="8.6" width="4.2" height="11.4" rx="1.7" opacity=".26"/><rect x="16.4" y="4.6" width="4.2" height="15.4" rx="1.7" opacity=".26"/>', s); },
  mic: function (s) { return F('<path d="M12 2.6a3.1 3.1 0 0 0-3.1 3.1v5.1a3.1 3.1 0 0 0 6.2 0V5.7A3.1 3.1 0 0 0 12 2.6Z"/><path d="M5.6 10.9a1.1 1.1 0 0 1 1.1 1.1 5.3 5.3 0 0 0 10.6 0 1.1 1.1 0 0 1 2.2 0 7.5 7.5 0 0 1-6.4 7.4v1.1a1.1 1.1 0 0 1-2.2 0v-1.1a7.5 7.5 0 0 1-6.4-7.4 1.1 1.1 0 0 1 1.1-1.1Z"/>', s); },
  phone: function (s) { return F('<path d="M7.4 3.2a2 2 0 0 1 2.4 1l1 2.2a2 2 0 0 1-.4 2.3l-1 .9c1 2 2.6 3.6 4.6 4.6l.9-1a2 2 0 0 1 2.3-.4l2.2 1a2 2 0 0 1 1 2.4l-.6 2A2.4 2.4 0 0 1 17.4 21C10 20.6 3.4 14 3 6.6a2.4 2.4 0 0 1 2-2.5l2.4-.9Z"/>', s); },
  heart: function (s) { return F('<path d="M12 20.7 4.6 13.4a4.9 4.9 0 0 1 0-7 4.9 4.9 0 0 1 7 0l.4.4.4-.4a4.9 4.9 0 0 1 7 0 4.9 4.9 0 0 1 0 7Z"/>', s); },
  folder: function (s) { return F('<path d="M3.1 7.4A2.6 2.6 0 0 1 5.7 4.8h3.1l1.9 2.2h7.6a2.6 2.6 0 0 1 2.6 2.6v6.8a2.6 2.6 0 0 1-2.6 2.6H5.7a2.6 2.6 0 0 1-2.6-2.6Z"/>', s); },
  more: function (s) { return F('<circle cx="12" cy="4.6" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="12" cy="19.4" r="1.9"/>', s); },
  plus: function (s) { return F('<path d="M12 3.4a1.5 1.5 0 0 1 1.5 1.5v5.6h5.6a1.5 1.5 0 0 1 0 3h-5.6v5.6a1.5 1.5 0 0 1-3 0v-5.6H4.9a1.5 1.5 0 0 1 0-3h5.6V4.9A1.5 1.5 0 0 1 12 3.4Z"/>', s); },
  lock: function (s) { return F('<path d="M12 1.9a5 5 0 0 0-5 5v1.6H6.4A2.5 2.5 0 0 0 3.9 11v8.1a2.5 2.5 0 0 0 2.5 2.5h11.2a2.5 2.5 0 0 0 2.5-2.5V11a2.5 2.5 0 0 0-2.5-2.5h-.6V6.9a5 5 0 0 0-5-5Zm0 2.2a2.8 2.8 0 0 1 2.8 2.8v1.6H9.2V6.9A2.8 2.8 0 0 1 12 4.1Zm0 8.2a1.8 1.8 0 0 1 1 3.3v1.7a1 1 0 0 1-2 0v-1.7a1.8 1.8 0 0 1 1-3.3Z"/>', s); },
  pin: function (s) { s = s || 20; return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17v5"/><path d="M9 10.8a2 2 0 0 1-1.1 1.8l-1.8.9A2 2 0 0 0 5 15.2V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.8a2 2 0 0 0-1.1-1.7l-1.8-.9A2 2 0 0 1 15 10.8V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></svg>'; },
  clock: function (s) { return F('<path fill-rule="evenodd" clip-rule="evenodd" d="M12 2.4a9.6 9.6 0 1 0 0 19.2 9.6 9.6 0 0 0 0-19.2Zm0 2.3a7.3 7.3 0 1 1 0 14.6 7.3 7.3 0 0 1 0-14.6Zm-.9 3a1.1 1.1 0 0 1 2.2 0v4.1l2.7 1.6a1.1 1.1 0 0 1-1.1 1.9l-3.2-1.9a1.1 1.1 0 0 1-.6-1v-4.7Z"/>', s); },
  poll: function (s) { return F('<path d="M5.2 10.2a1.7 1.7 0 0 1 1.7 1.7v6.4a1.7 1.7 0 0 1-3.4 0v-6.4a1.7 1.7 0 0 1 1.7-1.7Zm6.8-6.4a1.7 1.7 0 0 1 1.7 1.7v12.8a1.7 1.7 0 0 1-3.4 0V5.5a1.7 1.7 0 0 1 1.7-1.7Zm6.8 8.4a1.7 1.7 0 0 1 1.7 1.7v4.4a1.7 1.7 0 0 1-3.4 0v-4.4a1.7 1.7 0 0 1 1.7-1.7Z"/>', s); },
  close: function (s) { return ST('<path d="M6 6l12 12M18 6L6 18"/>', s, 2.6); },
  down: function (s) { return ST('<path d="M12 3.4v11.2"/><path d="M7.2 10.4 12 15.2l4.8-4.8"/><path d="M4.6 19.8h14.8"/>', s, 2.1); },
  lang: function (s) { return ST('<circle cx="12" cy="12" r="9.2"/><path d="M3 12h18M12 2.8c2.6 2.6 2.6 15.8 0 18.4M12 2.8c-2.6 2.6-2.6 15.8 0 18.4"/>', s, 1.9); },
  play: function (s) { return F('<path d="M12 2.4a9.6 9.6 0 1 0 0 19.2 9.6 9.6 0 0 0 0-19.2Zm-1.9 5.7 6.2 3.9-6.2 3.9V8.1Z"/>', s); },
  tri: function (s) { return F('<path d="M9.4 5.2v13.6L20 12z"/>', s); },
  volOn: function (s) { return F('<path d="M4 9.4h3.3L12 5.6v12.8L7.3 14.6H4a1 1 0 0 1-1-1V10.4a1 1 0 0 1 1-1Z"/><path d="M15.2 8.4a5 5 0 0 1 0 7.2l-1.5-1.5a2.9 2.9 0 0 0 0-4.2l1.5-1.5Zm2.4-2.5a8.6 8.6 0 0 1 0 12.2L16 16.5a6.5 6.5 0 0 0 0-9l1.6-1.6Z"/>', s); },
  volOff: function (s) { return F('<path d="M4 9.4h3.3L12 5.6v12.8L7.3 14.6H4a1 1 0 0 1-1-1V10.4a1 1 0 0 1 1-1Z"/><path d="M15.4 9.4 20 14m0-4.6L15.4 14" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>', s); },
  bell: function (s) { return F('<path d="M12 3.2a5.9 5.9 0 0 0-5.9 5.9c0 3.7-1.1 5.2-2 6.2-.3.4-.1 1 .4 1h15c.5 0 .7-.6.4-1-.9-1-2-2.5-2-6.2A5.9 5.9 0 0 0 12 3.2Z"/><path d="M9.7 18.7a2.4 2.4 0 0 0 4.6 0" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" fill="none"/>', s); },
  bellOff: function (s) { return F('<path d="M12 3.2a5.9 5.9 0 0 0-5.9 5.9c0 3.7-1.1 5.2-2 6.2-.3.4-.1 1 .4 1h15c.5 0 .7-.6.4-1-.9-1-2-2.5-2-6.2A5.9 5.9 0 0 0 12 3.2Z"/><path d="M9.7 18.7a2.4 2.4 0 0 0 4.6 0" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" fill="none"/><path d="M3.6 3.4 20.4 20.6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" fill="none"/>', s); },
  copy: function (s) { return F('<path fill-rule="evenodd" clip-rule="evenodd" d="M9 3.4h7.2A2.8 2.8 0 0 1 19 6.2v7.2a2.8 2.8 0 0 1-2.8 2.8H9A2.8 2.8 0 0 1 6.2 13.4V6.2A2.8 2.8 0 0 1 9 3.4Zm0 2.2a.6.6 0 0 0-.6.6v7.2c0 .3.3.6.6.6h7.2c.3 0 .6-.3.6-.6V6.2a.6.6 0 0 0-.6-.6H9Z"/><path d="M5 8.6a1.1 1.1 0 0 1 0 2.2v6.4c0 .4.4.8.8.8h6.4a1.1 1.1 0 0 1 0 2.2H5.8A3 3 0 0 1 2.8 17.2V8.6H5Z"/>', s); },
  trash: function (s) { return F('<path d="M9.4 2.6h5.2a1.6 1.6 0 0 1 1.6 1.6v.9h3.3a1.1 1.1 0 0 1 0 2.2h-.9l-.8 12.1a2.2 2.2 0 0 1-2.2 2H8.4a2.2 2.2 0 0 1-2.2-2L5.4 7.3h-.9a1.1 1.1 0 0 1 0-2.2h3.3v-.9a1.6 1.6 0 0 1 1.6-1.6Zm-.4 4.7.7 11.6h4.6l.7-11.6H9Z"/>', s); },
  logout: function (s) { return F('<path d="M14.4 3.1h3.1a3.2 3.2 0 0 1 3.2 3.2v11.4a3.2 3.2 0 0 1-3.2 3.2h-3.1a1.1 1.1 0 0 1 0-2.2h3.1c.6 0 1-.4 1-1V6.3c0-.6-.4-1-1-1h-3.1a1.1 1.1 0 0 1 0-2.2Z"/><path d="M3.4 10.9h8.5l-2.4-2.4a1.1 1.1 0 0 1 1.5-1.6l4.3 4.3a1.1 1.1 0 0 1 0 1.6l-4.3 4.3a1.1 1.1 0 0 1-1.5-1.6l2.4-2.4H3.4a1.1 1.1 0 0 1 0-2.2Z"/>', s); }
};

var PERF = { boot: (window.performance && performance.now()) || 0, marks: {} };
var SLOW = 0;
try { var sm = /[?&]slow=(\d+)/.exec(location.search); if (sm) SLOW = Math.min(5000, Number(sm[1])); } catch (e) {}
function pmark(k) {
  if (PERF.marks[k] !== undefined) return;
  PERF.marks[k] = Math.round(((window.performance && performance.now()) || 0) - PERF.boot);
}
window.__kcPerf = PERF;
var SESS_CHK = 0;
function checkSession(force) {
  var now = Date.now();
  if (!ME) return;
  if (!force && now - SESS_CHK < 8000) return;
  SESS_CHK = now;
  fetch('/api/me', { headers: { 'Accept': 'application/json' } }).then(function (r) {
    return r.json().catch(function () { return {}; }).then(function (d) {
      var dead = r.status === 401 || !d || !d.user;
      if (!dead) return;
      try {
        ME = null;
        $('app').classList.add('hidden');
        $('auth').classList.remove('hidden');
        authMode(false);
        var msg = 'جلسة الدخول خلصت. سجّل الدخول تاني.';
        authErr(msg);
        toast(msg);
      } catch (e) {}
    });
  }).catch(function () {});
}
var NET = { pend: 0, ok: Date.now(), shown: 0, offline: false };
function lammahSVG(w, cls, spin) {
  var h = Math.round(w * 0.62);
  /* The ring and the word stay still; a small dot travels around the ring. */
  var dot = spin
    ? '<circle class="lmdot" r="6.5" fill="currentColor"><animateMotion dur="2.2s" repeatCount="indefinite" path="M 100,17 A 92,45 0 1,1 100,107 A 92,45 0 1,1 100,17"/></circle>'
    : '<circle cx="180.5" cy="31.5" r="6.5" fill="currentColor"/>';
  return '<svg class="lmk' + (cls ? ' ' + cls : '') + '" viewBox="0 0 200 124" width="' + w + '" height="' + h + '" aria-hidden="true">' +
    '<g class="lmo"><g transform="rotate(-22 100 62)"><ellipse cx="100" cy="62" rx="92" ry="45" fill="none" stroke="currentColor" stroke-width="2.6" opacity=".5"/>' +
    dot + '</g></g>' +
    '<text x="100" y="92" text-anchor="middle" font-family="Inter,Noto Sans Arabic,sans-serif" font-size="80" font-weight="800" fill="currentColor" letter-spacing="-2">\u0644\u0645\u0651\u0629</text></svg>';
}
function netLogoHTML() {
  return '<div class="netload"><button class="netlogo" id="netRetry" aria-label="\u062d\u0627\u0648\u0644 \u062a\u0627\u0646\u064a">' + lammahSVG(140, '', true) + '</button></div>';
}
function netPaint(kind) {
  var ov = $('netov'); if (!ov) return;
  var ar = LANG === 'ar';
  if (!kind) { ov.className = 'netov hidden'; ov.innerHTML = ''; NET.shown = 0; return; }
  if (NET.shown === kind && ov.className.indexOf('netov') === 0 && ov.innerHTML) { ov.className = 'netov'; return; }
  NET.shown = kind;
  var title = kind === 'off' ? (ar ? 'لا يوجد اتصال' : 'You are offline') : (ar ? 'الاتصال بطيء' : 'Slow connection');
  ov.className = 'netov';
  ov.innerHTML = '<span class="netdot"></span><b>' + E(title) + '</b><button id="netRetry" aria-label="' + E(ar ? 'إعادة' : 'Retry') + '">\u21bb</button>';
  var rb = $('netRetry');
  if (rb) rb.onclick = netRetry;
}
function netCheck() {
  if (!document.getElementById('netov')) return;
  if (NET.offline) { if (NET.shown !== 'off') netPaint('off'); return; }
  if (NET.pend > 0 && Date.now() - NET.ok > 4200) { if (NET.shown !== 'slow') netPaint('slow'); }
  else if (NET.shown === 'slow' && NET.pend === 0) netPaint(null);
}
function netRetry() {
  netPaint(null);
  NET.ok = Date.now(); NET.pend = 0;
  try { if (typeof loadChats === 'function' && CURSCREEN === 's-chats') { loadChats(); } } catch (e) {}
  try {
    if (typeof loadChats === 'function' && CURSCREEN === 's-chats') { loadChats(); return; }
    if (typeof loadReels === 'function' && CURSCREEN === 's-reels') { loadReels(); return; }
    if (typeof loadStories === 'function' && CURSCREEN === 's-stories') { loadStories(); return; }
  } catch (e) {}
  netPaint(null);
}
window.addEventListener('offline', function () { NET.offline = true; netPaint('off'); });
window.addEventListener('online', function () {
  if (!NET.offline) return;
  NET.offline = false; NET.ok = Date.now(); netPaint(null); netRetry();
});
setInterval(function () { if (NET.pend > 0 || NET.shown) netCheck(); }, 1200);
function api(path, body, tok) {
  var opt = { method: body === null || body === undefined ? 'GET' : 'POST', headers: {} };
  if (opt.method === 'POST') { opt.headers['content-type'] = 'application/json'; opt.body = JSON.stringify(body); }
  if (tok) opt.headers['x-unlock'] = tok;
  try { if (window.AbortSignal && AbortSignal.timeout) opt.signal = AbortSignal.timeout(30000); } catch (e) {}
  NET.pend++;
  var out = fetch(path, opt).then(function (r) {
    NET.pend = Math.max(0, NET.pend - 1);
    if (r.ok) NET.ok = Date.now();
    netCheck();
    return r.json().catch(function () { return {}; }).then(function (d) {
      if (r.status === 401) {
        var authCall = /^\/api\/(login|signup|reset|me)\b/.test(path);
        if (!authCall && ME) { try { SESS_CHK = 0; checkSession(true); } catch (e) {} d = d || {}; d.message = ''; }
      }
      else if (!r.ok) {
        try { console.error('[api] ' + path + ' -> ' + r.status, d); } catch (e) {}
        d = d || {};
        if (!d.message) {
          var code = r.status ? ' (' + (LANG === 'ar' ? arDigits(String(r.status)) : String(r.status)) + ')' : '';
          d.message = t('common.error') + code;
        }
      }
      return { ok: r.ok, status: r.status, d: d || {} };
    });
  }).catch(function () {
    NET.pend = Math.max(0, NET.pend - 1);
    netCheck();
    return { ok: false, status: 0, d: { message: t('common.net') } };
  });
  if (SLOW) out = out.then(function (r) { return new Promise(function (res) { setTimeout(function () { res(r); }, SLOW); }); });
  return out;
}
function num(n) { var v = String(n); return LANG === 'ar' ? arDigits(v) : v; }
function toast(msg) {
  if (!msg) return;
  var el = $('toast'); el.textContent = msg; el.classList.add('on');
  clearTimeout(window._tt); window._tt = setTimeout(function () { el.classList.remove('on'); }, 3400);
}
function pad(n) { return (n < 10 ? '0' : '') + n; }
function tClock(ts) { var d = new Date(ts); var s = pad(d.getHours()) + ':' + pad(d.getMinutes()); return LANG === 'ar' ? arDigits(s) : s; }
function agoRaw(ts) {
  if (!ts) return '';
  var s = Math.floor((Date.now() - ts) / 1000);
  if (s < 60) return t('common.now');
  if (s < 3600) return Math.floor(s / 60) + t('common.min');
  var d = new Date(ts), n = new Date();
  if (d.toDateString() === n.toDateString()) return tClock(ts);
  var y = new Date(n.getTime() - 86400000);
  if (d.toDateString() === y.toDateString()) return t('common.yesterday');
  if (LANG === 'en') return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
  return pad(d.getDate()) + '/' + pad(d.getMonth() + 1);
}
function ago(ts) { var s = agoRaw(ts); return LANG === 'ar' ? arDigits(s) : s; }
function dayLabel(ts) {
  var d = new Date(ts), n = new Date();
  if (d.toDateString() === n.toDateString()) return t('common.today');
  var y = new Date(n.getTime() - 86400000);
  if (d.toDateString() === y.toDateString()) return t('common.yesterday');
  if (LANG === 'en') return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  return arDigits(pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear());
}
function colOf(u) {
  u = String(u || 'x'); var n = 0;
  for (var i = 0; i < u.length; i++) n = (n * 31 + u.charCodeAt(i)) % 997;
  var cols = ['#0d9488', '#7c3aed', '#f97316', '#2563eb', '#e11d48', '#0891b2', '#65a30d', '#c026d3'];
  return cols[n % cols.length];
}
function photoURL(id) { return '/api/photo?id=' + id; }
function avHTML(name, username, avatarId, cls) {
  var c = 'av ' + (cls || '');
  var hasRing = !!(username && STORY_RING[username]);
  if (hasRing) c += ' ring';
  var ringAttr = hasRing ? ' data-story="' + E(username) + '"' : '';
  var ini = (name || '?').slice(0, 1), bg = colOf(username || name);
  var avAttrs = ' data-avu="' + E(username || '') + '" data-avn="' + E(name || '') + '" data-avi="' + (avatarId || 0) + '"';
  if (avatarId && !DATA_SAVER) return '<div class="' + c + '"' + ringAttr + avAttrs + ' data-n="' + E(ini) + '" data-bg="' + bg + '"><img src="' + photoURL(avatarId) + '" alt="" loading="lazy" decoding="async"></div>';
  return '<div class="' + c + '"' + ringAttr + avAttrs + ' style="background:' + bg + '">' + E(ini) + '</div>';
}
/* A photo that no longer exists falls back to the initial-letter circle instead of a broken icon. */
document.addEventListener('error', function (ev) {
  var el = ev.target;
  if (!el || !el.tagName || el.tagName !== 'IMG') return;
  var box = el.parentNode;
  while (box && box.nodeType === 1 && !box.getAttribute('data-n')) box = box.parentNode;
  if (!box || box.nodeType !== 1) return;
  var ch = box.getAttribute('data-n') || '?';
  box.innerHTML = '';
  box.style.background = box.getAttribute('data-bg') || '#0d9488';
  box.textContent = ch;
}, true);

/* ---------- language ---------- */
function applyDataSaver() {
  DATA_SAVER = S('data_saver') === '1';
  document.body.classList.toggle('datasaver', DATA_SAVER);
}
function applyLang() {
  var ar = LANG === 'ar';
  document.documentElement.lang = ar ? 'ar' : 'en';
  document.documentElement.dir = ar ? 'rtl' : 'ltr';
  try { localStorage.setItem('kc_lang', LANG); } catch (e) {}
  var i, els = document.querySelectorAll('[data-i18n]');
  for (i = 0; i < els.length; i++) els[i].textContent = t(els[i].getAttribute('data-i18n'));
  els = document.querySelectorAll('[data-i18n-ph]');
  for (i = 0; i < els.length; i++) els[i].setAttribute('placeholder', t(els[i].getAttribute('data-i18n-ph')));
  var lb = $('btnLang'); if (lb) lb.textContent = ar ? 'AR' : 'EN';
  var al = $('authLang'); if (al) al.textContent = t('lang.other');
  paintNav();
  var mf = $('mf'); if (mf) mf.href = '/api/manifest?i=' + ((ME && ME.icon) || 0);
  if (ME) { renderAll(); }
}
function toggleLang() { LANG = LANG === 'ar' ? 'en' : 'ar'; try { localStorage.setItem('kc_lang_choice', LANG); } catch (e) {} applyLang(); }

/* ---------- nav ---------- */
var NAV = [
  ['nvChats', 'chats', 'nav.chats', IC.chat, 's-chats'],
  ['nvCommunity', 'community', 'nav.community', IC.people, 's-community'],
  ['nvReels', 'reels', 'nav.reels', null, 's-reels'],
  ['nvStories', 'stories', 'nav.stories', IC.chat, 's-stories'],
  ['nvCalls', 'calls', 'nav.calls', IC.phone, 's-calls'],
  ['nvMe', 'me', 'nav.me', IC.user, 's-profile']
];
function navBase(id) { return id === 'nvStories' ? ' orb' : (id === 'nvMe' ? ' me' : ''); }
function orbIcon(size) {
  return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 48 48" fill="none" aria-hidden="true">' +
    '<circle cx="23" cy="25" r="10.6" fill="currentColor"/>' +
    '<ellipse cx="23" cy="25" rx="19" ry="6.2" transform="rotate(-18 23 25)" stroke="currentColor" stroke-width="2.5" opacity=".9"/>' +
    '<circle cx="38.6" cy="17.6" r="3.5" fill="currentColor"/></svg>';
}
IC = new Proxy(IC, { get: function (t, k) { if (k in t) return t[k]; return function () { return ''; }; } });

var BUILD_ID = '469';
(function () {
  try {
    fetch('/build.json?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (d) {
      if (!d || !d.build || d.build === BUILD_ID) return;
      try { if (sessionStorage.getItem('kc_reloaded') === d.build) return; sessionStorage.setItem('kc_reloaded', d.build); } catch (e) {}
      try { console.log('[build] new build available:', d.build); } catch (e) {}
    }).catch(function () {});
  } catch (e) {}
})();

var NAVIC = { stories: 'M12 3.1c-5 0-9 3.6-9 8 0 2.2.9 4.1 2.4 5.5-.1 1-.5 2-1.2 2.9-.2.3 0 .7.4.7 1.7-.1 3.1-.6 4.2-1.4 1 .3 2.1.4 3.2.4 5 0 9-3.6 9-8s-4-8.1-9-8.1Z', chats: 'M12 3.1c-5 0-9 3.6-9 8 0 2.2.9 4.1 2.4 5.5-.1 1-.5 2-1.2 2.9-.2.3 0 .7.4.7 1.7-.1 3.1-.6 4.2-1.4 1 .3 2.1.4 3.2.4 5 0 9-3.6 9-8s-4-8.1-9-8.1Z' };
function paintNav() {
  for (var i = 0; i < NAV.length; i++) {
    var b = $(NAV[i][0]); if (!b) continue;
    var key = NAV[i][1];
    if (key === 'stories') {
      b.innerHTML = '<span class="orbIn">' + orbIcon(31) + '</span><span class="lbl">' + E(t(NAV[i][2])) + '</span>';
      continue;
    }
    var svg = key === 'chats' ? IC.chat(22)
      : key === 'community' ? IC.people(22)
      : key === 'reels' ? IC.play(22)
      : key === 'me' ? (ME ? avHTML(ME.name, ME.username, ME.avatar_id, 'navav') : IC.user(22))
      : IC.phone(22);
    b.innerHTML = svg + '<span class="lbl">' + E(t(NAV[i][2])) + '</span>';
  }
  var d = $('navDot'); if (d) d.className = 'dot' + (UNREAD > 0 ? '' : ' hidden');
}

var ARCH_BACK = false;
var SCREENS = ['s-qa', 's-stories', 's-chats', 's-community', 's-reels', 's-feed', 's-chans', 's-channel', 's-contacts', 's-calls', 's-call', 's-opps', 's-skills', 's-ask', 's-idea', 's-pages', 's-wfh', 's-live', 's-gcall', 's-thread', 's-search', 's-profile', 's-user', 's-admin', 's-set'];
var CURSCREEN = 's-chats';

/* ---------- back button / history layers ---------- */
var LAYERS = [], POPPING = false;
var ROOT_TABS = ['s-stories', 's-chats', 's-community', 's-reels', 's-calls', 's-profile'];
function isRootTab(id) { return ROOT_TABS.indexOf(id) >= 0; }
function syncOverlays() {
  var sw = document.getElementById('sheetWrap');
  var sv = document.getElementById('storyView');
  var cf = document.getElementById('ciFloat');
  var cw = document.getElementById('callWrap');
  var on = !!(sw && sw.className.indexOf('on') >= 0) ||
           !!(sv && sv.className.indexOf('on') >= 0) ||
           !!cf ||
           !!(cw && cw.className.indexOf('on') >= 0);
  document.body.classList.toggle('ovl', on);
}
function layerPush(kind, fn) {
  setTimeout(syncOverlays, 0);
  LAYERS.push({ kind: kind, fn: fn });
  try { history.pushState({ kc: LAYERS.length }, ''); } catch (e) {}
}
function layerClose(kind) {
  setTimeout(syncOverlays, 0);
  for (var i = LAYERS.length - 1; i >= 0; i--) {
    if (LAYERS[i].kind === kind) {
      LAYERS.splice(i, 1);
      try { history.replaceState({ kc: LAYERS.length }, ''); } catch (e) {}
      return true;
    }
  }
  return false;
}
function layerReset() {
  setTimeout(syncOverlays, 0);
  if (!LAYERS.length) return;
  LAYERS.length = 0;
  try { history.replaceState({ kc: 0 }, ''); } catch (e) {}
}
window.addEventListener('popstate', function () {
  var top = LAYERS.pop();
  if (!top) return;
  POPPING = true;
  try { top.fn(); } catch (e) {}
  POPPING = false;
});
try { history.replaceState({ kc: 0 }, ''); } catch (e) {}

function show(id, noNav, layerKind) {
  document.body.classList.toggle('thread', id === 's-thread');
  document.body.classList.toggle('tab-chats', id === 's-chats');
  document.body.classList.toggle('tab-reels', id === 's-reels');
  document.body.classList.toggle('tab-community', id === 's-community');
  var ib0 = document.getElementById('instBar');
  if (ib0) ib0.style.display = (id === 's-chats' && !document.body.classList.contains('ovl') && !document.body.classList.contains('kb-open')) ? 'flex' : 'none';
  var i;
  var prev = CURSCREEN;
  var navEl = document.querySelector('.bn');
  var wasHidden = !!(navEl && navEl.style.display === 'none');
  for (i = 0; i < SCREENS.length; i++) {
    var el = $(SCREENS[i]); if (!el) continue;
    el.className = 'screen' + (SCREENS[i] === id ? ' on' : '');
  }
  CURSCREEN = id;
  var nav = document.querySelector('.bn');
  if (nav) nav.style.display = noNav ? 'none' : '';
  var hdr = $('mainHdr');
  if (hdr) hdr.style.display = (id === 's-thread' || id === 's-reels' || id === 's-gcall' || id === 's-live' || id === 's-stories') ? 'none' : '';
  for (i = 0; i < NAV.length; i++) {
    var b = $(NAV[i][0]);
    if (b) b.className = (NAV[i][4] === id ? 'on' : '') + navBase(NAV[i][0]);
  }
  if (id !== 's-thread') stopPoll();
  if (id === 's-community') { try { paintTiles(); } catch (e) {} }
  window.scrollTo(0, 0);
  var bnNew = $('btnNew');
  if (bnNew) bnNew.style.display = (id === 's-chats') ? 'none' : '';
  if (FABOPEN && id !== 's-chats') closeFab();
  if (!POPPING && id !== prev) {
    if (isRootTab(id)) layerReset();
    else if (layerKind === 'call') {
      layerPush('call', function () { if (CALL) hangup(); else show(prev, wasHidden); });
    } else {
      layerPush('screen', function () { show(prev, wasHidden); });
    }
  }
}

function renderAll() {
  paintMe();
  paintNav();
  renderChats();
  renderPeople();
  renderContacts();
  renderCalls();
  if (CURSCREEN === 's-community') paintTiles();
  if (CURSCREEN === 's-feed') { renderCommSegs(); renderCommBox(); loadCommunity(COMM_SPACE); }
  if (CURSCREEN === 's-stories') loadStories();
  if (CURSCREEN === 's-reels') openReels();
  if (CURSCREEN === 's-profile') renderProfile();
  if (CURSCREEN === 's-chats') loadChats();
}

/* ---------- brand ---------- */
var BOOT_T0 = Date.now();
function orbitSpin(size) {
  size = size || 24;
  return '<svg class="orb" width="' + size + '" height="' + size + '" viewBox="0 0 48 48" aria-hidden="true">' +
    '<circle cx="24" cy="24" r="8.5" fill="currentColor" opacity=".9"/>' +
    '<g transform="rotate(-28 24 24)"><ellipse cx="24" cy="24" rx="16" ry="5.6" fill="none" stroke="currentColor" stroke-width="1.9" opacity=".5"/>' +
    '<circle r="2.9" fill="currentColor"><animateMotion dur="3.4s" repeatCount="indefinite" path="M16,0 a16,5.6 0 1,0 -32,0 a16,5.6 0 1,0 32,0" transform="translate(24 24)"/></circle></g></svg>';
}
var SPLASH_AT = Date.now();
var SPLASH_SETTLED = false;
function splashSettled() { SPLASH_SETTLED = true; hideSplash(); }
function hideSplash() {
  var el = $('splash');
  if (!el || el.className.indexOf('gone') >= 0) return;
  if (!SPLASH_SETTLED) { setTimeout(hideSplash, 120); return; }
  el.className = 'gone';
}
(function watchSplash() {
  var dot = document.querySelector('#splash .spdot');
  if (dot) {
    dot.addEventListener('animationend', splashSettled);
    dot.addEventListener('webkitAnimationEnd', splashSettled);
  }
  setTimeout(splashSettled, 900);
})();
function markLoaderHTML() {
  return '<div class="mkloadbox"><svg class="mkload" viewBox="0 0 200 200" aria-hidden="true">' +
    '<g class="spkaf"><rect x="44" y="54" width="112" height="19" rx="9.5" fill="currentColor"/>' +
    '<rect x="139" y="30" width="19" height="34" rx="9.5" fill="currentColor"/>' +
    '<path d="M58 76 A42 42 0 0 0 142 76" fill="none" stroke="currentColor" stroke-width="19" stroke-linecap="round"/></g>' +
    '<g class="sporbit"><circle class="spball" cx="100" cy="70" r="9.5" fill="#7c5cff"/></g>' +
    '<circle class="spdot" cx="100" cy="100" r="9.5" fill="#7c5cff"/></svg></div>';
}
var BUB_PATH = 'M0 -126c-92 0-167 61-167 138 0 46 27 86 69 111l-17 58c-4 15 13 25 23 17l59-40c11 1 22 2 33 2 92 0 167-61 167-138S92 -126 0 -126Z';
function markInline(size, dur) {
  var id = 'om' + Math.round(Math.random() * 1e6);
  var d = dur || '9s';
  return '<svg viewBox="0 0 100 100" width="' + size + '" height="' + size + '" class="omark" aria-hidden="true">' +
    '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f9e8f"/><stop offset="1" stop-color="#5b46e8"/></linearGradient></defs>' +
    '<circle cx="50" cy="50" r="21" fill="#fff"/>' +
    '<g transform="rotate(-28 50 50)"><ellipse cx="50" cy="50" rx="35" ry="12.8" fill="none" stroke="#fff" stroke-width="2.7" opacity=".7"/>' +
    '<circle r="4.2" fill="#fff"><animateMotion dur="' + d + '" repeatCount="indefinite" path="M35,0 a35,12.8 0 1,0 -70,0 a35,12.8 0 1,0 70,0" transform="translate(50 50)"/></circle></g>' +
    '<g transform="translate(49.2 50.6) scale(0.117)"><path d="' + BUB_PATH + '" fill="url(#' + id + ')"/>' +
    '<circle cx="-38" cy="14" r="16" fill="#fff"/><circle cx="0" cy="14" r="16" fill="#fff"/><circle cx="38" cy="14" r="16" fill="#fff"/></g></svg>';
}
function paintMark() {
  var h = $('hdrMark');
  if (h) h.innerHTML = lammahSVG(60).replace('viewBox="0 0 200 124"', 'viewBox="-20 -24 240 172"');
}
function paintBrand() {
  var nm = CFG.name || 'Chat';
  document.title = nm;
  var ids = ['authName', 'brandName'];
  for (var i = 0; i < ids.length; i++) { var el = $(ids[i]); if (el) el.textContent = nm; }
  var sp = $('spName'); if (sp) sp.textContent = CFG.tagline || nm;
  var mk = CFG.nameEn || nm;
  var m1 = $('authMark');
  if (m1) m1.textContent = mk.slice(0, 1).toUpperCase();
  paintMark();
  var at = document.querySelector('meta[name=apple-mobile-web-app-title]');
  if (at) at.setAttribute('content', nm);
  var tc = $('tc'); if (tc) tc.setAttribute('content', CFG.theme || '#0d9488');
}

/* ---------- auth ---------- */
function authErr(m) { var e = $('authErr'); e.textContent = m || ''; e.style.display = m ? 'block' : 'none'; }
function authMode(signup) {
  $('loginForm').className = signup ? 'hidden' : '';
  $('signupForm').className = signup ? '' : 'hidden';
  var sw = $('authSwitch');
  sw.innerHTML = (signup ? t('auth.haveAccount') : t('auth.noAccount')) + ' <button type="button" class="linkbtn">' + (signup ? t('auth.toLogin') : t('auth.toSignup')) + '</button>';
  sw.querySelector('button').onclick = function () { authMode(!signup); };
  authErr('');
}
function hydrateChats() {
  if (CHATS.length || GROUPS.length) return;
  var c = cacheGet('kc_chats');
  if (!c) return;
  CHATS = c.chats || []; GROUPS = c.groups || []; UNREAD = c.unread || 0;
  renderChats(); paintNav(); renderContacts();
}
function paintMe() {
  if (!ME) return;
  var b = $('btnMe');
  if (b) { b.setAttribute('aria-label', LANG === 'ar' ? 'الملف الشخصي' : 'Profile'); b.innerHTML = avHTML(ME.name, ME.username, ME.avatar_id, 'me'); }
  var nv = $('nvMe');
  if (nv) nv.innerHTML = avHTML(ME.name, ME.username, ME.avatar_id, 'navav') + '<span class="lbl">' + E(t('nav.me')) + '</span>';
}
function afterAuth(user) {
  try { var u0 = new URLSearchParams(location.search).get('u'); if (u0) setTimeout(function () { openUser(u0); }, 900); } catch (e) {}
  /* A different account must never see the previous account's cached chats or threads. */
  var prev = null;
  try { prev = JSON.parse(localStorage.getItem('kc_me') || 'null'); } catch (e) {}
  if (prev && prev.id && user && prev.id !== user.id) {
    try {
      var ks = [], i;
      for (i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf('kc_') === 0 && k !== 'kc_lang' && k !== 'kc_theme') ks.push(k); }
      for (i = 0; i < ks.length; i++) localStorage.removeItem(ks[i]);
    } catch (e) {}
    CHATS = []; GROUPS = []; CUR = null; MSG_MAP = {}; LAST_ID = 0;
  }
  ME = user;
  if (!ME.settings || typeof ME.settings !== 'object') ME.settings = {};
  applyDataSaver();
  if (S('lock_on') === '1') setTimeout(lockApp, 80);
  setTimeout(function () { loadStories(); }, 400);
  cacheSet('kc_me', { id: user.id, name: user.name, username: user.username, avatar_id: user.avatar_id, theme: user.theme });
  applyTheme(user.theme || 'teal');
  paintMe();
  $('auth').classList.add('hidden');
  $('app').classList.remove('hidden');
  var mf = $('mf'); if (mf) mf.href = '/api/manifest?i=' + (user.icon || 0);
  paintNav(); hydrateChats(); loadChats(); loadGroups(); renderPeople(); renderContacts(); renderCalls(); loadStickers(); paintTiles(); loadAppBg();
  show('s-chats');
  startPing();
  loadStories();
  setTimeout(checkLoginAlerts, 1200);
  api('/api/notices').then(function (r) {
    var ns = (r.d && r.d.notices) || [];
    if (!ns.length) return;
    var hh = sheetHead(LANG === 'ar' ? 'تنبيه' : 'Notice');
    hh += '<div class="sbody">';
    for (var i = 0; i < ns.length; i++) hh += '<p class="note" style="margin-bottom:10px">' + E(LANG === 'ar' ? arDigits(ns[i].body) : ns[i].body) + '</p>';
    hh += '</div>';
    openSheet(hh); bindSheetClose();
  });
}
setInterval(function () {
  var box = document.getElementById('msgs');
  if (!box) return;
  try {
    var now = Date.now(), bs = box.querySelectorAll('.bub[data-mid]'), i;
    for (i = 0; i < bs.length; i++) {
      var b = bs[i], mid = b.getAttribute('data-mid'), m = MSG_MAP[mid];
      if (m && m.expires_at && m.expires_at <= now) {
        var dups = box.querySelectorAll('.bub[data-mid="' + mid + '"]');
        for (var k = 0; k < dups.length; k++) { if (dups[k].parentNode) dups[k].parentNode.removeChild(dups[k]); }
        delete MSG_MAP[mid];
      }
    }
  } catch (e) {}
}, 1000);
function checkLoginAlerts() {
  api('/api/login-alerts').then(function (r) {
    if (!r.ok) return;
    var as = (r.d && r.d.alerts) || [];
    if (!as.length) return;
    var ar = LANG === 'ar';
    var h = sheetHead(ar ? 'تنبيه أمان' : 'Security alert');
    h += '<div class="sbody">';
    h += '<p class="note">' + E(ar ? 'دخول جديد على حسابك من جهاز غير مسجل من قبل:' : 'New sign-in from a device we have not seen before:') + '</p>';
    for (var i = 0; i < as.length; i++) {
      h += '<div class="alrow"><b>' + E(as[i].label) + '</b><small>' + E(ago(as[i].created_at)) + '</small></div>';
    }
    h += '<p class="note">' + E(ar ? 'إذا لم يكن هذا الدخول أنت، غيّر كلمة السر من الإعدادات.' : 'If this was not you, change your password in Settings.') + '</p>';
    h += '<button class="btn" id="laOk">' + E(ar ? 'هذا أنا' : 'That was me') + '</button></div>';
    openSheet(h); bindSheetClose();
    var ok = $('laOk');
    if (ok) ok.onclick = function () {
      closeSheet();
      api('/api/login-alerts', { ids: as.map(function (x) { return x.id; }) });
    };
  });
}
function logout() {
  api('/api/logout', {}).then(function () {
    try {
      var ks = [], i;
      for (i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf('kc_') === 0) ks.push(k); }
      for (i = 0; i < ks.length; i++) localStorage.removeItem(ks[i]);
    } catch (e) {}
    ME = null; CHATS = []; CUR = null; stopPoll(); stopPing();
    $('app').classList.add('hidden'); $('auth').classList.remove('hidden');
    authMode(false);
  });
}

/* ---------- chats list ---------- */
function loadChats() {
  return api('/api/chats').then(function (r) {
    if (!r.ok) return;
    CHATS = r.d.chats || [];
    ARCHIVED_N = r.d.archived || 0;
    UNREAD = r.d.unread || 0;
    renderChats();
    paintNav();
    renderContacts();
  });
}
function loadGroups() {
  return api('/api/groups').then(function (r) {
    if (!r.ok) return;
    GROUPS = r.d.groups || [];
    renderChats();
  });
}
function taminPreview(lb) {
  var b = String(lb || '');
  if (b.indexOf('tamin:') !== 0) return '';
  var k = b.slice(6);
  if (k === 'arrived') return 'اطمئنان: وصلت بالسلامة';
  if (k === 'onway') return 'اطمئنان: أنا في الطريق';
  if (k === 'ok') return 'اطمئنان: الحمد لله، وصلت';
  return 'رسالة اطمئنان';
}
function bodyPreview(lb) {
  var b = String(lb || '');
  if (b === 'Voice note') return t('thread.voice');
  if (b === 'Photo') return 'صورة';
  if (b === 'Document') return 'ملف';
  if (b.indexOf('tamin:') === 0) return taminPreview(b);
  if (b.indexOf('loc:') === 0) return 'موقع تقريبي';
  if (b.indexOf('live:') === 0) return 'موقع مباشر';
  return b;
}
function previewOf(c) {
  if (c.locked) return t('common.locked');
  if (c.blocked) return t('common.blockedMe');
  if (c.blocked_by) return t('common.blockedBy');
  return bodyPreview(c.last_body || '');
}

/* ---------- تبويبات المحادثات ---------- */
function chatFiltersSave() { try { localStorage.setItem('kc_filters', JSON.stringify(FILTERS)); } catch (e) {} }
function unreadCount() {
  var n = 0;
  for (var i = 0; i < CHATS.length; i++) if (CHATS[i].unread) n++;
  return n;
}
function paintChatTabs() {
  var box = $('chatTabs'); if (!box) return;
  var ar = LANG === 'ar';
  var un = unreadCount();
  var tabs = [['all', ar ? 'الكل' : 'All', 0], ['unread', ar ? 'غير مقروءة' : 'Unread', un], ['fav', ar ? 'المفضلة' : 'Favourites', 0], ['groups', ar ? 'المجموعات' : 'Groups', 0]];
  var h = '';
  for (var i = 0; i < tabs.length; i++) {
    var t = tabs[i];
    h += '<button class="ctab' + (CHATTAB === t[0] ? ' on' : '') + '" data-ct="' + t[0] + '">' + E(t[1]) +
      (t[2] ? '<i>' + (t[2] > 99 ? '99+' : t[2]) + '</i>' : '') + '</button>';
  }
  for (var f = 0; f < FILTERS.length; f++) {
    var fl = FILTERS[f];
    h += '<button class="ctab fld' + (CHATTAB === 'f:' + fl.id ? ' on' : '') + '" data-ct="f:' + fl.id + '">' + IC.folder(13) + '<span>' + E(fl.name) + '</span></button>';
  }
  box.innerHTML = h;
  var bs = box.querySelectorAll('[data-ct]');
  for (var j = 0; j < bs.length; j++) {
    bs[j].onclick = function () {
      var v = this.getAttribute('data-ct');
      if (CHATTAB === v && v.indexOf('f:') === 0) { folderSheet(v.slice(2)); return; }
      CHATTAB = v; paintChatTabs(); renderChats();
    };
  }
  if ($('ctAdd')) $('ctAdd').onclick = function () { newFilterSheet(); };
  var fab = $('archFab'), fbn = $('archN');
  if (fab) fab.style.display = '';
  if (fbn) { fbn.textContent = ARCHIVED_N > 99 ? '99+' : String(ARCHIVED_N); fbn.style.display = ARCHIVED_N ? '' : 'none'; }
  var ar2 = $('archRow');
  if (ar2) { ar2.style.display = 'none'; ar2.innerHTML = ''; }
}
function openArchived() {
  var ar = LANG === 'ar';
  api('/api/chats?hidden=1').then(function (r) {
    var list = (r.d && r.d.chats) || [];
    var h = '<div class="shead archhead"><button class="hbtn" id="archBack" aria-label="' + E(ar ? 'رجوع' : 'Back') + '">' + IC.back(22) + '</button><b>' + E(ar ? 'المحادثات المؤرشفة' : 'Archived chats') + '</b><button class="x" id="shX">' + IC.close(20) + '</button></div>';
    h += '<div class="sbody">';
    if (!list.length) h += '<p class="note">' + E(ar ? 'لا توجد محادثات مؤرشفة.' : 'No archived chats.') + '</p>';
    for (var i = 0; i < list.length; i++) {
      var c = list[i];
      h += '<button class="archRow" data-arch="' + c.id + '">' + avHTML(c.name, c.username, c.avatar_id, 'sm') +
        '<span>' + E(c.name) + '</span><small>' + E(ago(c.last_at)) + '</small></button>';
    }
    h += '</div>';
    openSheet(h); bindSheetClose();
    var ab = $('archBack'); if (ab) ab.onclick = closeSheet;
    var bs = $('sheet').querySelectorAll('[data-arch]');
    for (var j = 0; j < bs.length; j++) {
      bs[j].onclick = function () { var id = Number(this.getAttribute('data-arch')); ARCH_BACK = true; closeSheet(); openChat(id); };
    }
  });
}
function delFilter(id) {
  var ar = LANG === 'ar';
  FILTERS = FILTERS.filter(function (f) { return String(f.id) !== String(id); });
  chatFiltersSave(); CHATTAB = 'all'; paintChatTabs(); renderChats();
  toast(ar ? 'تم حذف الفولدر' : 'Folder deleted');
}
function newFilterSheet(preIds) {
  var ar = LANG === 'ar';
  var pre = preIds || [];
  var h = sheetHead(ar ? 'فولدر جديد' : 'New folder');
  h += '<div class="sbody"><input id="flName" maxlength="20" placeholder="' + E(ar ? 'اسم الفولدر' : 'Folder name') + '">';
  h += '<p class="note">' + E(ar ? 'اختر المحادثات التي تظهر في المجلد.' : 'Pick the chats shown in this folder.') + '</p><div class="flpick">';
  for (var i = 0; i < CHATS.length; i++) {
    var pon = pre.indexOf(CHATS[i].id) >= 0 ? ' checked' : '';
    h += '<label class="flrow"><input type="checkbox" value="' + CHATS[i].id + '"' + pon + '><span>' + E(CHATS[i].name) + '</span></label>';
  }
  h += '</div><button class="btn" id="flGo">' + E(ar ? 'إنشاء' : 'Create') + '</button></div>';
  openSheet(h); bindSheetClose();
  $('flGo').onclick = function () {
    var name = ($('flName').value || '').trim();
    if (!name) { toast(ar ? 'اكتب اسم الفولدر' : 'Name the folder'); return; }
    var ids = [];
    var cbs = $('sheet').querySelectorAll('.flpick input:checked');
    for (var k = 0; k < cbs.length; k++) ids.push(Number(cbs[k].value));
    FILTERS.push({ id: Date.now(), name: name, ids: ids });
    chatFiltersSave(); closeSheet(); CHATTAB = 'f:' + FILTERS[FILTERS.length - 1].id;
    paintChatTabs(); renderChats();
    toast(ar ? 'تم إنشاء الفولدر' : 'Folder created');
  };
}
function folderSheet(id) {
  var ar = LANG === 'ar', fl = null;
  for (var i = 0; i < FILTERS.length; i++) if (String(FILTERS[i].id) === String(id)) fl = FILTERS[i];
  if (!fl) return;
  var h = sheetHead(ar ? 'فولدر المحادثات' : 'Chat folder');
  h += '<div class="sbody"><input id="flName" maxlength="20" placeholder="' + E(ar ? 'اسم الفولدر' : 'Folder name') + '" value="' + E(fl.name) + '">';
  h += '<p class="note">' + E(ar ? 'حدد المحادثات التي تظهر في المجلد.' : 'Tick the chats shown in this folder.') + '</p><div class="flpick">';
  for (var j = 0; j < CHATS.length; j++) {
    var on = fl.ids.indexOf(CHATS[j].id) >= 0 ? ' checked' : '';
    h += '<label class="flrow"><input type="checkbox" value="' + CHATS[j].id + '"' + on + '><span>' + E(CHATS[j].name) + '</span></label>';
  }
  h += '</div><button class="btn" id="flGo">' + E(ar ? 'حفظ' : 'Save') + '</button>';
  h += '<button class="btn" id="flDel" style="margin-top:8px;background:#f43f5e">' + E(ar ? 'حذف الفولدر' : 'Delete folder') + '</button></div>';
  openSheet(h); bindSheetClose();
  $('flGo').onclick = function () {
    var name = ($('flName').value || '').trim();
    if (!name) { toast(ar ? 'اكتب اسم الفولدر' : 'Name the folder'); return; }
    var ids = [], cbs = $('sheet').querySelectorAll('.flpick input:checked');
    for (var k = 0; k < cbs.length; k++) ids.push(Number(cbs[k].value));
    fl.name = name; fl.ids = ids;
    chatFiltersSave(); closeSheet(); paintChatTabs(); renderChats();
    toast(ar ? 'تم حفظ الفولدر' : 'Folder saved');
  };
  $('flDel').onclick = function () { closeSheet(); delFilter(id); };
}
function folderPick(kind, id) {
  var ar = LANG === 'ar';
  var h = sheetHead(ar ? 'إضافة إلى فولدر' : 'Add to folder');
  h += '<div class="sbody">';
  if (!FILTERS.length) h += '<p class="note">' + E(ar ? 'لا توجد مجلدات بعد، أنشئ واحدًا من هنا.' : 'No folders yet, make one here.') + '</p>';
  h += '<div class="flpick">';
  for (var i = 0; i < FILTERS.length; i++) {
    var on = FILTERS[i].ids.indexOf(id) >= 0 ? ' checked' : '';
    h += '<label class="flrow"><input type="checkbox" value="' + FILTERS[i].id + '"' + on + '><span>' + E(FILTERS[i].name) + '</span></label>';
  }
  h += '</div><button class="btn" id="fpNew">' + E(ar ? 'فولدر جديد' : 'New folder') + '</button></div>';
  openSheet(h); bindSheetClose();
  var cbs = $('sheet').querySelectorAll('.flpick input');
  for (var k = 0; k < cbs.length; k++) cbs[k].onchange = function () {
    var fid = String(this.value), want = this.checked;
    for (var q = 0; q < FILTERS.length; q++) if (String(FILTERS[q].id) === fid) {
      var at = FILTERS[q].ids.indexOf(id);
      if (want && at < 0) FILTERS[q].ids.push(id);
      if (!want && at >= 0) FILTERS[q].ids.splice(at, 1);
    }
    chatFiltersSave(); paintChatTabs();
    toast(want ? (ar ? 'أُضيفت للفولدر' : 'Added to folder') : (ar ? 'اتشالت من الفولدر' : 'Removed from folder'));
  };
  $('fpNew').onclick = function () { closeSheet(); setTimeout(function () { newFilterSheet([id]); }, 220); };
}
function chatInTab(c, isGroup) {
  if (CHATTAB === 'all') return !isGroup;
  if (CHATTAB === 'groups') return isGroup;
  if (CHATTAB === 'unread') return !isGroup && !!c.unread;
  if (CHATTAB === 'fav') return !isGroup && !!c.fav;
  if (CHATTAB.indexOf('f:') === 0) {
    var id = CHATTAB.slice(2);
    for (var i = 0; i < FILTERS.length; i++) if (String(FILTERS[i].id) === id) return FILTERS[i].ids.indexOf(c.id) >= 0;
  }
  return true;
}

var DRAFT_T = null;
function pinKey(kind, id) { return (kind === 'g' ? 'g' : 'c') + id; }
function pinList() { try { return JSON.parse(localStorage.getItem('kc_pin_chats') || '[]') || []; } catch (e) { return []; } }
function pinHas(kind, id) { return pinList().indexOf(pinKey(kind, id)) >= 0; }
function pinToggle(kind, id) {
  var l = pinList(), k = pinKey(kind, id), i = l.indexOf(k);
  if (i >= 0) l.splice(i, 1); else l.push(k);
  try { localStorage.setItem('kc_pin_chats', JSON.stringify(l)); } catch (e) {}
  renderChats();
  toast(i >= 0 ? 'تم إلغاء التثبيت' : 'تم تثبيت المحادثة في الأعلى');
}
function rowFind(kind, id) {
  var i, arr = kind === 'g' ? GROUPS : CHATS;
  for (i = 0; i < arr.length; i++) { if (String(arr[i].id) === String(id)) return arr[i]; }
  return null;
}
function rowMenu(kind, id) {
  var pinned = pinHas(kind, id), d = rowFind(kind, id) || {};
  var muted = isMuted(d);
  var h = sheetHead('خيارات المحادثة');
  if (d.name) h += '<div class="hint" style="padding:0 18px 10px">' + E(d.name) + '</div>';
  h += '<div class="shlist">';
  h += '<button id="rowPinBtn">' + IC.pin(20) + '<span>' + (pinned ? 'إلغاء التثبيت' : 'تثبيت في الأعلى') + '</span></button>';
  h += '<button id="rowMuteBtn">' + (muted ? IC.bell(20) : IC.bellOff(20)) + '<span>' + (muted ? 'إلغاء كتم الإشعارات' : 'كتم الإشعارات') + '</span></button>';
  if (kind === 'c') h += '<button id="rowFoldBtn">' + IC.folder(20) + '<span>' + (LANG === 'ar' ? 'إضافة إلى فولدر' : 'Add to folder') + '</span></button>';
  h += '</div>';
  openSheet(h); bindSheetClose();
  $('rowPinBtn').onclick = function () { closeSheet(); pinToggle(kind, id); };
  if ($('rowFoldBtn')) $('rowFoldBtn').onclick = function () { closeSheet(); setTimeout(function () { folderPick('c', id); }, 200); };
  $('rowMuteBtn').onclick = function () {
    closeSheet();
    if (muted) rowSetMute(kind, id, -1); else setTimeout(function () { rowMuteSheet(kind, id); }, 220);
  };
}
function rowMuteSheet(kind, id) {
  var d = rowFind(kind, id) || {};
  var h = sheetHead('كتم الإشعارات');
  h += '<div class="hint" style="padding:0 18px 10px">' + E(kind === 'g'
    ? 'لن تصلك إشعارات من هذه المجموعة، وستبقى الرسائل تصل عاديًا.'
    : 'لن تصلك إشعارات من هذه المحادثة، وستبقى الرسائل تصل عاديًا.') + '</div>';
  h += '<div class="shlist">';
  var opts = [[8 * 3600 * 1000, '٨ ساعات'], [7 * 86400 * 1000, 'أسبوع'], [0, 'دائمًا']];
  for (var i = 0; i < opts.length; i++) {
    h += '<button data-rmu="' + opts[i][0] + '">' + IC.bellOff(20) + '<span>' + E(opts[i][1]) + '</span></button>';
  }
  if (isMuted(d)) h += '<button data-rmu="-1" class="danger">' + IC.bell(20) + '<span>إلغاء الكتم</span></button>';
  h += '</div>';
  openSheet(h); bindSheetClose();
  var bs = $('sheet').querySelectorAll('[data-rmu]');
  for (var j = 0; j < bs.length; j++) {
    bs[j].onclick = function () { var v = Number(this.getAttribute('data-rmu')); closeSheet(); rowSetMute(kind, id, v); };
  }
}
function rowSetMute(kind, id, v) {
  var body = { scope: kind === 'g' ? 'group' : 'chat', id: Number(id), action: v < 0 ? 'unmute' : 'mute' };
  if (v >= 0) body.until = v ? Date.now() + v : 0;
  api('/api/mute', body).then(function (r) {
    if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
    var d = rowFind(kind, id);
    if (d) { d.mute = r.d.muted ? 1 : 0; d.mute_until = r.d.mute_until || 0; }
    if (CUR && String(CUR.id) === String(id) && ((kind === 'g') === (CUR.type === 'group')) && CUR.data) {
      CUR.data.mute = r.d.muted ? 1 : 0;
      CUR.data.mute_until = r.d.mute_until || 0;
      paintMuteIcon();
    }
    toast(r.d.muted ? 'تم كتم الإشعارات' : 'تم إلغاء الكتم');
    renderChats();
    loadChats();
    if (kind === 'g') loadGroups();
  });
}
function draftKey(tp, id) { return 'kc_draft_' + tp + '_' + id; }
function draftGet(tp, id) { try { return localStorage.getItem(draftKey(tp, id)) || ''; } catch (e) { return ''; } }
function draftSet(tp, id, v) { try { if (v) localStorage.setItem(draftKey(tp, id), v); else localStorage.removeItem(draftKey(tp, id)); } catch (e) {} }
function draftHTML(tp, id) {
  var d = draftGet(tp, id);
  if (!d) return '';
  var s = d.replace(/\s+/g, ' ').trim();
  if (s.length > 70) s = s.slice(0, 70) + '…';
  return '<span class="draft"><b>مسودة:</b> ' + E(s) + '</span>';
}
function draftSaveNow() {
  if (!CUR) return;
  var el = $('msgInput'); if (!el) return;
  draftSet(CUR.type === 'group' ? 'g' : 'c', CUR.id, (el.value || '').trim());
}
function draftRestore() {
  var el = $('msgInput'); if (!el) return;
  el.value = CUR ? draftGet(CUR.type === 'group' ? 'g' : 'c', CUR.id) : '';
  el.style.height = 'auto';
  if (el.value) el.style.height = Math.min(144, el.scrollHeight) + 'px';
  mainMode();
  setTimeout(function () { var b = $('msgs'); if (b) b.scrollTop = b.scrollHeight; }, 350);
}
function renderChats() {
  var box = $('chatsList'); if (!box) return;
  paintChatTabs();
  if (!CHATS.length && !GROUPS.length) {
    box.innerHTML = '<div class="empty"><div class="ico">' + IC.chat(46) + '</div><b>' + E(t('chats.emptyTitle')) + '</b><p>' + E(t('chats.emptyBody')) + '</p></div>';
    return;
  }
  var rows = [], seen = {};
  for (var g = 0; g < GROUPS.length; g++) {
    var gg = GROUPS[g];
    if (!chatInTab(gg, true)) continue;
    var gp = pinHas('g', gg.id);
    rows.push({ kind: 'g', id: gg.id, pinned: gp, last: gg.last_at || gg.created_at || 0,
      html: '<div class="row" data-grp="' + gg.id + '"><div class="av gav">' + IC.people(24) + '</div>' +
        '<div class="mid"><div class="top"><b>' + E(gg.name) + '</b>' + (gp ? '<span class="pinIco">' + IC.pin(13) + '</span>' : '') + (gg.mute ? '<span class="muteIco on">' + IC.bellOff(13) + '</span>' : '') + '<span class="tm">' + E(ago(gg.last_at || gg.created_at)) + '</span></div>' +
        '<div class="bot">' + (draftHTML('g', gg.id) || ('<span class="prev">' + E(gg.last_body ? bodyPreview(gg.last_body) : (fmtShort(gg.n) + ' ' + t('groups.membersN'))) + '</span>')) + '</div></div></div>' });
  }
  for (var i = 0; i < CHATS.length; i++) {
    var c = CHATS[i];
    if (seen['c' + c.id]) continue;
    if (!chatInTab(c, false)) continue;
    seen['c' + c.id] = 1;
    var cp = pinHas('c', c.id);
    rows.push({ kind: 'c', id: c.id, pinned: cp, last: c.last_at || 0,
      html: '<div class="row" data-chat="' + c.id + '">' + '<span class="avwrap' + (c.online ? ' on' : '') + '">' + avHTML(c.name, c.username, c.avatar_id) + '</span>' +
        '<div class="mid"><div class="top"><b>' + E(c.name) + V(c) + '</b>' + (cp ? '<span class="pinIco">' + IC.pin(13) + '</span>' : '') + (c.mute ? '<span class="muteIco on">' + IC.bellOff(13) + '</span>' : '') + '<span class="tm">' + E(ago(c.last_at)) + '</span></div>' +
        '<div class="bot">' + (c.locked ? IC.lock(13) + ' ' : '') + (draftHTML('c', c.id) || ('<span class="prev">' + E(previewOf(c)) + '</span>')) +
        (c.unread ? '<span class="badge">' + (c.unread > 99 ? '99+' : c.unread) + '</span>' : '') + '</div></div></div>' });
  }
  rows.sort(function (a, b) { if (a.pinned !== b.pinned) return a.pinned ? -1 : 1; return (b.last || 0) - (a.last || 0); });
  var h = '';
  for (var r = 0; r < rows.length; r++) h += rows[r].html;
  if (!h && CHATTAB.indexOf('f:') === 0) h = '<div class="empty"><div class="ico">' + IC.folder(46) + '</div><b>' + E(LANG === 'ar' ? 'الفولدر فاضي' : 'Empty folder') + '</b><p>' + E(LANG === 'ar' ? 'اضغط على اسم المجلد في الأعلى لاختيار محادثاته.' : 'Tap the folder tab above to pick its chats.') + '</p></div>';
  if (!h) h = '<div class="empty"><div class="ico">' + IC.chat(46) + '</div><b>' + E(LANG === 'ar' ? 'لا يوجد شيء هنا' : 'Nothing here') + '</b><p>' + E(LANG === 'ar' ? 'جرّب تبويبًا آخر.' : 'Try another tab.') + '</p></div>';
  box.innerHTML = h;
  paintBadges($('profBadges'));
  pmark('chats');
  cacheSet('kc_chats', { chats: CHATS, groups: GROUPS, unread: UNREAD });
  var all = box.querySelectorAll('[data-chat],[data-grp]');
  for (var j = 0; j < all.length; j++) {
    (function (el) {
      var isG = el.hasAttribute('data-grp');
      var rid = Number(isG ? el.getAttribute('data-grp') : el.getAttribute('data-chat'));
      el.onclick = function () { if (isG) openGroup(rid); else openChat(rid); };
      el.oncontextmenu = function (ev) { ev.preventDefault(); rowMenu(isG ? 'g' : 'c', rid); };
    })(all[j]);
  }
}

/* ---------- people search ---------- */
function userRow(u) {
  return '<div class="row" data-u="' + u.id + '" data-un="' + E(u.username) + '">' + avHTML(u.name, u.username, u.avatar_id) +
    '<div class="mid"><div class="top"><b>' + E(u.name) + '</b></div><div class="bot"><span class="prev">' + unameHTML(u.username) + '</span></div></div></div>';
}
function bindUserRows(box) {
  var rows = box.querySelectorAll('[data-u]');
  for (var i = 0; i < rows.length; i++) {
    rows[i].onclick = function () { openChat(null, this.getAttribute('data-un')); };
  }
}
var QT = null;
function renderPeople() {
  var inp = $('qPeople'); if (!inp) return;
  inp.oninput = function () {
    var v = inp.value.trim();
    clearTimeout(QT);
    var box = $('peopleResults');
    if (v.length < 1) { box.innerHTML = ''; return; }
    QT = setTimeout(function () {
      api('/api/search?q=' + encodeURIComponent(v)).then(function (r) {
        var us = (r.d && r.d.users) || [];
        if (!us.length) { box.innerHTML = '<div class="hint">' + E(t('search.empty')) + '</div>'; return; }
        var h = '<div class="sect">' + E(t('search.people')) + '</div>';
        for (var i = 0; i < us.length; i++) h += userRow(us[i]);
        box.innerHTML = h; bindUserRows(box);
      });
    }, 260);
  };
}

/* ---------- contacts ---------- */
function loadSuggest() {
  var box = $('sugBox'); if (!box) return;
  api('/api/follow?what=suggest').then(function (r) {
    var list = (r.ok && r.d && r.d.suggest) || [];
    var ar = LANG === 'ar';
    if (!list.length) { box.innerHTML = ''; return; }
    var h = '<div class="sect">' + E(ar ? 'اقتراحات لك' : 'Suggestions for you') + '</div>';
    for (var i = 0; i < list.length; i++) {
      var u = list[i];
      var sub = u.mutual > 0 ? (ar ? 'يتابعه ' + u.mutual + ' ممن تتابعهم' : 'Followed by ' + u.mutual + ' you follow')
        : (ar ? fmtShort(u.followers) + ' متابع' : fmtShort(u.followers) + ' followers');
      h += '<div class="row" data-sug="' + u.username + '">' + avHTML(u.name, u.username, u.avatar_id) +
        '<div class="mid"><div class="top"><b>' + E(u.name) + '</b></div><div class="bot"><span class="prev">' + unameHTML(u.username) + ' · ' + E(sub) + '</span></div></div>' +
        '<button class="mini" data-sugfol="' + u.id + '">' + E(ar ? 'متابعة' : 'Follow') + '</button></div>';
    }
    box.innerHTML = h;
    var bs = box.querySelectorAll('[data-sugfol]');
    for (var j = 0; j < bs.length; j++) {
      bs[j].onclick = function (e) {
        e.stopPropagation();
        var btn = this;
        api('/api/follow', { action: 'follow', user_id: Number(this.getAttribute('data-sugfol')) }).then(function (r2) {
          if (r2.ok) {
            toast(ar ? 'تمت المتابعة' : 'Following');
            var row = btn.closest('[data-sug]');
            if (row) row.parentNode.removeChild(row);
          } else toast((r2.d && r2.d.message) || t('common.error'));
        });
      };
    }
    var rs = box.querySelectorAll('[data-sug]');
    for (var k = 0; k < rs.length; k++) rs[k].onclick = function () { openUser(this.getAttribute('data-sug')); };
  });
}

function renderContacts() {
  var box = $('contactsList'); if (!box) return;
  loadSuggest();
  if (!CHATS.length) {
    box.innerHTML = '<div class="empty"><div class="ico">' + IC.user(46) + '</div><b>' + E(t('contacts.emptyTitle')) + '</b><p>' + E(t('contacts.emptyBody')) + '</p></div>';
  } else {
    var h = '';
    for (var i = 0; i < CHATS.length; i++) {
      var c = CHATS[i];
      h += '<div class="row" data-cc="' + c.id + '">' + avHTML(c.name, c.username, c.avatar_id) +
        '<div class="mid"><div class="top"><b>' + E(c.name) + '</b></div><div class="bot"><span class="prev">' + unameHTML(c.username) + '</span></div></div>' +
        '<button class="mini" data-msg="' + c.id + '">' + E(t('contacts.message')) + '</button></div>';
    }
    box.innerHTML = h;
    var rows = box.querySelectorAll('[data-cc]');
    for (var j = 0; j < rows.length; j++) rows[j].onclick = function () { openChat(Number(this.getAttribute('data-cc'))); };
  }
  var inp = $('qContacts');
  if (inp && !inp._bound) {
    inp._bound = 1;
    inp.oninput = function () {
      var v = inp.value.trim(); var out = $('contactsResults');
      clearTimeout(QT);
      if (v.length < 1) { out.innerHTML = ''; return; }
      QT = setTimeout(function () {
        api('/api/search?q=' + encodeURIComponent(v)).then(function (r) {
          var us = (r.d && r.d.users) || [];
          var h = '';
          for (var i = 0; i < us.length; i++) h += userRow(us[i]);
          out.innerHTML = h || '<div class="hint">' + E(t('search.empty')) + '</div>';
          bindUserRows(out);
        });
      }, 260);
    };
  }
}

/* ---------- calls ---------- */
var CALL = null, CALLTIMER = null, CALLPOLL = null, INCOMING = null, RINGTICK = null;
/* TURN credentials live here only: rotate by replacing TURN_CRED. */
var TURN_CRED = { username: 'b444baf8b5a63562a442d969', credential: 'Lh5lYWKozXeQyU+i' };
var ICECFG = { iceServers: [
  { urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302'] },
  { urls: ['stun:stun.relay.metered.ca:80'] },
  { urls: ['turn:global.relay.metered.ca:80',
           'turn:global.relay.metered.ca:80?transport=tcp',
           'turn:global.relay.metered.ca:443',
           'turns:global.relay.metered.ca:443?transport=tcp'],
    username: TURN_CRED.username, credential: TURN_CRED.credential },
  { urls: ['turn:freeturn.net:3478', 'turns:freeturn.net:5349'], username: 'free', credential: 'free' }
] };

function fmtDur(ms) {
  var s = Math.max(0, Math.floor(ms / 1000));
  var m = Math.floor(s / 60), r = s % 60;
  if (m >= 60) return Math.floor(m / 60) + ':' + pad(m % 60) + ':' + pad(r);
  return m + ':' + pad(r);
}

function renderCalls() {
  var box = $('callsBody'); if (!box) return;
  var snap = cacheGet('kc_calls');
  paintCalls(snap && snap.calls);
  api('/api/calls').then(function (r) {
    if (!r.ok) return;
    cacheSet('kc_calls', { calls: r.d.calls || [] });
    paintCalls(r.d.calls || []);
    if (r.d.incoming && !CALL && !INCOMING) showIncoming(r.d.incoming);
    if (CALL && r.d.calls) {
      var mine = null;
      for (var i = 0; i < r.d.calls.length; i++) if (r.d.calls[i].id === CALL.id) mine = r.d.calls[i];
      if (mine && (mine.ended_at || mine.status === 'declined' || mine.status === 'missed' || mine.status === 'cancelled')) endCallLocal();
    }
  });
}

function paintCalls(list) {
  var box = $('callsBody'); if (!box) return;
  list = list || [];
  var h = '<div class="callTopBar"><button class="pill" id="newCall">' + IC.phone(18) + '<span>' + E(t('calls.new')) + '</span></button></div>';
  if (!list.length) {
    h += '<div class="empty"><div class="ico">' + IC.phone(46) + '</div><b>' + E(t('calls.emptyTitle')) + '</b><p>' + E(t('calls.emptyBody2')) + '</p></div>';
  } else {
    h += '<div class="rows">';
    for (var i = 0; i < list.length; i++) {
      var c = list[i];
      var miss = (!c.outgoing && (c.status === 'missed' || c.status === 'declined'));
      var label = c.status === 'ended' || c.status === 'active'
        ? (c.outgoing ? t('calls.outgoing') : t('calls.incoming'))
        : (c.status === 'missed' ? t('calls.missed') : c.status === 'declined' ? t('calls.declined') : c.status === 'cancelled' ? t('calls.cancelled') : t('calls.outgoing'));
      var dur = (c.answered_at && c.ended_at) ? ' · ' + fmtDur(c.ended_at - c.answered_at) : '';
      h += '<div class="row callRow" data-call="' + c.peer.id + '" data-kind="' + E(c.kind) + '">' +
        '<div class="ico' + (miss ? ' miss' : '') + '">' + (c.kind === 'video' ? IC.image(19) : IC.phone(18)) + '</div>' +
        '<div class="mid"><div class="top"><b>' + E(c.peer.name || c.peer.username) + '</b></div>' +
        '<div class="bot"><span class="prev">' + (c.outgoing ? '↗ ' : '↙ ') + E(label) + E(dur) + ' · ' + E(ago(c.created_at)) + '</span></div></div>' +
        '<button class="mini" data-ring="' + c.peer.id + '" data-rk="' + E(c.kind) + '">' + E(c.kind === 'video' ? t('calls.video') : t('calls.voice')) + '</button></div>';
    }
    h += '</div>';
  }
  box.innerHTML = h;
  var nb = $('newCall'); if (nb) nb.onclick = pickCall;
  var bs = box.querySelectorAll('[data-ring]');
  for (var j = 0; j < bs.length; j++) {
    bs[j].onclick = function (e) {
      e.stopPropagation();
      startCall(Number(this.getAttribute('data-ring')), this.getAttribute('data-rk'), nameOf(Number(this.getAttribute('data-ring'))));
    };
  }
}

function nameOf(id) {
  for (var i = 0; i < CHATS.length; i++) {
    if (CHATS[i].other_id === id || CHATS[i].id === id) return CHATS[i].name || CHATS[i].username;
  }
  return '';
}

function pickCall() {
  var h = sheetHead(t('calls.pickTitle'));
  h += '<div class="sbody">';
  if (!CHATS.length) h += '<div class="hint">' + E(t('calls.noOne')) + '</div>';
  for (var i = 0; i < CHATS.length; i++) {
    var c = CHATS[i];
    var pid = c.other_id || c.id;
    h += '<div class="pickrow">' + avHTML(c.name, c.username, c.avatar_id) +
      '<div class="mid"><b>' + E(c.name || c.username) + '</b></div>' +
      '<button class="mini" data-pk="' + pid + '" data-k="audio">' + E(t('calls.voice')) + '</button>' +
      '<button class="mini" data-pk="' + pid + '" data-k="video">' + E(t('calls.video')) + '</button></div>';
  }
  h += '</div>';
  openSheet(h);
  bindSheetClose();
  var bs = $('sheet').querySelectorAll('[data-pk]');
  for (var j = 0; j < bs.length; j++) {
    bs[j].onclick = function () {
      var id = Number(this.getAttribute('data-pk')), k = this.getAttribute('data-k');
      closeSheet();
      startCall(id, k, nameOf(id));
    };
  }
}

function startCall(peerId, kind, name) {
  if (CALL) { toast(t('calls.ringing')); return; }
  api('/api/calls', { action: 'start', to: peerId, kind: kind }).then(function (r) {
    if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
    CALL = { id: r.d.id, kind: r.d.kind, role: 'caller', peer: { id: peerId, name: name }, last: 0, muted: false, cam: r.d.kind === 'video' };
    openCallUI();
    getMedia().then(function (stream) { if (!CALL) return; CALL.stream = stream; buildPC(); offer(); }).catch(function () {
      toast(t('calls.noMedia')); hangup();
    });
  });
}

function openCallUI() {
  $('callWho').textContent = (CALL.peer && CALL.peer.name) || '';
  $('callState').textContent = t('calls.ringing');
  if (typeof CALL.facing !== 'string') CALL.facing = 'user';
  if (typeof CALL.spk !== 'boolean') CALL.spk = CALL.kind === 'video';
  if (!CALL.vol) CALL.vol = 1;
  $('cmMute').className = 'cbtn';
  $('cmMute').innerHTML = IC.mic(24);
  $('cmCam').innerHTML = IC.video(24);
  $('cmFlip').innerHTML = IC.camFlip(24);
  $('cmSpk').innerHTML = IC.speaker(24);
  $('cmVol').innerHTML = IC.volHigh(24);
  $('cmEnd').innerHTML = IC.phone(26);
  $('cmEnd').onclick = hangup;
  $('cmMute').onclick = function () {
    if (!CALL || !CALL.stream) return;
    var t2 = CALL.stream.getAudioTracks()[0]; if (!t2) return;
    t2.enabled = !t2.enabled; CALL.muted = !t2.enabled;
    $('cmMute').className = 'cbtn' + (CALL.muted ? ' off' : '');
  };
  $('cmCam').setAttribute('aria-label', t('calls.videoBtn'));
  $('cmFlip').setAttribute('aria-label', t('calls.flipBtn'));
  $('cmSpk').setAttribute('aria-label', t('calls.spkBtn'));
  $('cmVol').setAttribute('aria-label', t('calls.volBtn'));
  $('cmCam').onclick = toggleVideo;
  $('cmFlip').onclick = flipCamera;
  $('cmSpk').onclick = toggleRoute;
  $('cmVol').onclick = toggleVolume;
  applyVideoLayout();
  setCallUI();
  show('s-call', true, 'call');
  clearInterval(CALLPOLL);
  CALLPOLL = setInterval(pollSignals, 1200);
}

/* ---------- call controls: video, camera flip, audio route, volume ---------- */

function applyVideoLayout() {
  if (!CALL) return;
  var video = CALL.kind === 'video';
  var av = $('callAv');
  if (av) {
    if (video) av.style.display = 'none';
    else {
      av.style.display = '';
      av.innerHTML = avHTML((CALL.peer && CALL.peer.name) || '', (CALL.peer && CALL.peer.username) || '', (CALL.peer && CALL.peer.avatar_id) || null, 'big');
    }
  }
  var hasCam = !!(CALL.stream && CALL.stream.getVideoTracks && CALL.stream.getVideoTracks().length);
  var loc = $('callLocal');
  if (loc) loc.style.display = (video && CALL.cam && hasCam) ? '' : 'none';
}

function setCallUI() {
  if (!CALL) return;
  var cam = $('cmCam');
  if (cam) cam.className = 'cbtn' + ((CALL.kind === 'video' && !CALL.cam) ? ' off' : '');
  var spk = $('cmSpk');
  if (spk) spk.className = 'cbtn' + (CALL.spk ? ' off' : '');
  var vol = $('cmVol');
  if (vol) {
    var low = CALL.vol < 0.8;
    vol.className = 'cbtn';
    vol.innerHTML = low ? IC.volLow(24) : IC.volHigh(24);
  }
  var fl = $('cmFlip');
  var hasLocalCam = !!(CALL.stream && CALL.stream.getVideoTracks && CALL.stream.getVideoTracks().length);
  if (fl) fl.style.display = (CALL.kind === 'video' && hasLocalCam) ? '' : 'none';
}

function toggleVideo() {
  if (!CALL) return;
  var v = (CALL.stream && CALL.stream.getVideoTracks) ? CALL.stream.getVideoTracks()[0] : null;
  if (v) {
    v.enabled = !v.enabled;
    CALL.cam = v.enabled;
    applyVideoLayout();
    setCallUI();
    return;
  }
  startVideo();
}

function startVideo() {
  if (!CALL) return;
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { toast(t('calls.noMedia')); return; }
  navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: 'user', width: { ideal: 1280 } } }).then(function (vs) {
    if (!CALL) { vs.getTracks().forEach(function (x) { try { x.stop(); } catch (e) {} }); return; }
    var vt = vs.getVideoTracks()[0];
    if (!vt) { toast(t('calls.noCam')); return; }
    if (!CALL.stream) CALL.stream = new MediaStream();
    CALL.stream.addTrack(vt);
    CALL.cam = true;
    CALL.kind = 'video';
    CALL.facing = (vt.getSettings && vt.getSettings().facingMode) || 'user';
    var pc = buildPC();
    var sender = null, ss = pc.getSenders ? pc.getSenders() : [];
    for (var i = 0; i < ss.length; i++) { if (ss[i].track && ss[i].track.kind === 'video') sender = ss[i]; }
    if (sender && sender.replaceTrack) { sender.replaceTrack(vt).then(renegotiate).catch(renegotiate); }
    else { pc.addTrack(vt, CALL.stream); renegotiate(); }
    var loc = $('callLocal');
    if (loc) { loc.srcObject = CALL.stream; loc.play().catch(function () {}); }
    applyVideoLayout();
    setCallUI();
  }).catch(function () { toast(t('calls.noCam')); });
}

function renegotiate() {
  if (!CALL || !CALL.pc) return;
  var pc = CALL.pc;
  pc.createOffer().then(function (o) { return pc.setLocalDescription(o); }).then(function () {
    var d = pc.localDescription;
    sendSignal('offer', JSON.stringify({ type: d.type, sdp: d.sdp, re: 1 }));
  }).catch(function () {});
}

function flipCamera() {
  if (!CALL || !CALL.stream) return;
  var cur = CALL.stream.getVideoTracks()[0];
  if (!cur) { toast(t('calls.noCam')); return; }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { toast(t('calls.noCam')); return; }
  var next = CALL.facing === 'user' ? 'environment' : 'user';
  navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: next } } }).then(function (ns) {
    if (!CALL) { ns.getTracks().forEach(function (x) { try { x.stop(); } catch (e) {} }); return; }
    var nt = ns.getVideoTracks()[0];
    if (!nt) { toast(t('calls.noCam')); return; }
    var got = (nt.getSettings && nt.getSettings().facingMode) || '';
    if (got && got !== next) { try { nt.stop(); } catch (e) {} toast(t('calls.oneCam')); return; }
    var sender = null;
    if (CALL.pc && CALL.pc.getSenders) {
      var ss = CALL.pc.getSenders();
      for (var i = 0; i < ss.length; i++) { if (ss[i].track && ss[i].track.kind === 'video') sender = ss[i]; }
    }
    var done = function () {
      try { cur.stop(); } catch (e) {}
      try { CALL.stream.removeTrack(cur); } catch (e) {}
      try { CALL.stream.addTrack(nt); } catch (e) {}
      CALL.facing = next;
      var loc = $('callLocal');
      if (loc) { loc.srcObject = CALL.stream; loc.play().catch(function () {}); }
      setCallUI();
    };
    if (sender && sender.replaceTrack) sender.replaceTrack(nt).then(done).catch(done);
    else done();
  }).catch(function () { toast(t('calls.noCam')); });
}

function toggleRoute() {
  if (!CALL) return;
  var rem = $('callRemote');
  if (!rem || typeof rem.setSinkId !== 'function' || !navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) {
    toast(t('calls.routeOs')); return;
  }
  var want = CALL.spk ? 'ear' : 'speaker';
  navigator.mediaDevices.enumerateDevices().then(function (list) {
    var outs = list.filter(function (d) { return d.kind === 'audiooutput'; });
    var pick = null;
    for (var i = 0; i < outs.length; i++) {
      var lb = (outs[i].label || '').toLowerCase();
      if (want === 'speaker' && /speaker|external|مكبر|سبيكر/.test(lb)) { pick = outs[i]; break; }
      if (want === 'ear' && /earpiece|receiver|earphone|earbud|headset|سماعة/.test(lb) && !/speaker/.test(lb)) { pick = outs[i]; break; }
    }
    if (!pick) { toast(t('calls.routeNoDev')); return; }
    rem.setSinkId(pick.deviceId).then(function () {
      CALL.spk = want === 'speaker';
      setCallUI();
    }).catch(function () { toast(t('calls.routeOs')); });
  }).catch(function () { toast(t('calls.routeOs')); });
}

function toggleVolume() {
  if (!CALL) return;
  var rem = $('callRemote');
  if (!rem) return;
  var want = CALL.vol > 0.8 ? 0.45 : 1;
  try { rem.volume = want; } catch (e) {}
  if (Math.abs(rem.volume - want) > 0.05) { toast(t('calls.volOs')); return; }
  CALL.vol = want;
  setCallUI();
  toast(want < 0.8 ? t('calls.volLowMsg') : t('calls.volHighMsg'));
}

var AUDIO_CONSTRAINTS = { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 };
function getMedia() {
  var kind = CALL && CALL.kind;
  var want = kind === 'video' ? { audio: AUDIO_CONSTRAINTS, video: { facingMode: 'user', width: { ideal: 1280 } } } : { audio: AUDIO_CONSTRAINTS, video: false };
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return Promise.reject(new Error('no media'));
  return navigator.mediaDevices.getUserMedia(want);
}

function buildPC() {
  if (CALL.pc) return CALL.pc;
  var pc = new RTCPeerConnection(ICECFG);
  CALL.pc = pc;
  if (CALL.stream) {
    var loc = $('callLocal'); if (loc) { loc.srcObject = CALL.stream; loc.play().catch(function () {}); }
    CALL.stream.getTracks().forEach(function (tr) { pc.addTrack(tr, CALL.stream); });
  }
  pc.onicecandidate = function (e) {
    if (e.candidate) sendSignal('ice', JSON.stringify(e.candidate));
  };
  pc.ontrack = function (e) {
    var rem = $('callRemote');
    if (rem) {
      var rs = CALL.rstream;
      if (!rs) { rs = CALL.rstream = (e.streams && e.streams[0]) || new MediaStream(); rem.srcObject = rs; }
      if (e.track && rs.getTracks().indexOf(e.track) < 0) { try { rs.addTrack(e.track); } catch (err) {} }
      rem.play().catch(function () {
        var kick = function () { rem.play().catch(function () {}); };
        document.addEventListener('pointerdown', kick, { once: true });
        document.addEventListener('touchstart', kick, { once: true });
      });
      if (e.track && e.track.kind === 'video' && CALL.kind !== 'video') { CALL.kind = 'video'; applyVideoLayout(); setCallUI(); }
    }
    if (!CALL.startedAt) { CALL.startedAt = Date.now(); startTimer(); }
  };
  pc.onconnectionstatechange = function () {
    if (pc.connectionState === 'connected' && !CALL.startedAt) { CALL.startedAt = Date.now(); startTimer(); }
    if (pc.connectionState === 'failed') { $('callState').textContent = t('calls.ended'); }
  };
  return pc;
}

function startTimer() {
  clearInterval(CALLTIMER);
  $('callState').textContent = t('calls.live');
  setTimeout(function () {
    if (!CALL || CALL.kind !== 'video') return;
    var rem = $('callRemote');
    if (rem && rem.videoWidth === 0) {
      var av = $('callAv');
      if (av) {
        av.style.display = '';
        av.innerHTML = avHTML((CALL.peer && CALL.peer.name) || '', (CALL.peer && CALL.peer.username) || '', (CALL.peer && CALL.peer.avatar_id) || null, 'big');
      }
    }
  }, 4000);
  CALLTIMER = setInterval(function () {
    if (!CALL || !CALL.startedAt) return;
    $('callState').textContent = fmtDur(Date.now() - CALL.startedAt);
  }, 500);
}

function sendSignal(kind, payload) {
  if (!CALL) return;
  api('/api/calls', { action: 'signal', id: CALL.id, kind: kind, payload: payload });
}

function offer() {
  var pc = buildPC();
  pc.createOffer().then(function (o) { return pc.setLocalDescription(o); }).then(function () {
    sendSignal('offer', JSON.stringify(pc.localDescription));
  }).catch(function () {});
}

function pollSignals() {
  if (!CALL) return;
  api('/api/calls', { action: 'signals', id: CALL.id, after: CALL.last }).then(function (r) {
    if (!r.ok || !CALL) return;
    var sigs = r.d.signals || [];
    var chain = Promise.resolve();
    sigs.forEach(function (sg) {
      CALL.last = Math.max(CALL.last, sg.id);
      chain = chain.then(function () { return handleSignal(sg); });
    });
    chain.then(function () {
      if (r.d.status === 'declined' || r.d.status === 'missed' || r.d.status === 'cancelled' || r.d.status === 'ended') {
        if (!CALL.startedAt || r.d.status !== 'ended') { $('callState').textContent = t('calls.ended'); }
        endCallLocal();
      }
    });
  });
}

function handleSignal(sg) {
  if (!CALL) return Promise.resolve();
  var pc = buildPC();
  if (sg.kind === 'offer') {
    var o = JSON.parse(sg.payload);
    var fresh = !pc.currentRemoteDescription;
    if (fresh && CALL.role === 'callee') {
      return pc.setRemoteDescription(new RTCSessionDescription(o)).then(function () {
        return pc.createAnswer();
      }).then(function (a) {
        return pc.setLocalDescription(a);
      }).then(function () {
        sendSignal('answer', JSON.stringify(pc.localDescription));
      }).catch(function () {});
    }
    if (!fresh && o.re === 1 && pc.signalingState === 'stable') {
      return pc.setRemoteDescription(new RTCSessionDescription(o)).then(function () {
        return pc.createAnswer();
      }).then(function (a) {
        return pc.setLocalDescription(a);
      }).then(function () {
        var d = pc.localDescription;
        sendSignal('answer', JSON.stringify({ type: d.type, sdp: d.sdp, re: 1 }));
      }).catch(function () {});
    }
  }
  if (sg.kind === 'answer') {
    var a2 = JSON.parse(sg.payload);
    if (!pc.currentRemoteDescription && CALL.role === 'caller') {
      return pc.setRemoteDescription(new RTCSessionDescription(a2)).catch(function () {});
    }
    if (a2.re === 1 && pc.signalingState === 'have-local-offer') {
      return pc.setRemoteDescription(new RTCSessionDescription(a2)).catch(function () {});
    }
  }
  if (sg.kind === 'ice') {
    var cand = JSON.parse(sg.payload);
    return pc.addIceCandidate(new RTCIceCandidate(cand)).catch(function () {});
  }
  return Promise.resolve();
}

function showIncoming(c) {
  INCOMING = c;
  var h = sheetHead(t('calls.incomingTitle'));
  h += '<div class="sbody"><div class="incCall">' + avHTML(c.peer.name, c.peer.username, c.peer.avatar_id) +
    '<b>' + E(c.peer.name || c.peer.username) + '</b>' +
    '<span>' + E(c.kind === 'video' ? t('calls.video') : t('calls.voice')) + '</span></div>' +
    '<div class="incBtns"><button class="pill" id="icNo" style="background:#e11d48">' + E(t('calls.decline')) + '</button>' +
    '<button class="pill" id="icYes">' + E(t('calls.accept')) + '</button></div></div>';
  openSheet(h);
  var x = $('shX'); if (x) x.onclick = function () { declineIncoming(); };
  $('icNo').onclick = declineIncoming;
  $('icYes').onclick = acceptIncoming;
}

function declineIncoming() {
  var c = INCOMING; INCOMING = null; closeSheet();
  if (c) api('/api/calls', { action: 'decline', id: c.id });
}

function acceptIncoming() {
  var c = INCOMING; INCOMING = null; closeSheet();
  if (!c) return;
  api('/api/calls', { action: 'accept', id: c.id }).then(function (r) {
    if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
    CALL = { id: c.id, kind: c.kind, role: 'callee', peer: c.peer, last: 0, muted: false, cam: c.kind === 'video' };
    openCallUI();
    $('callState').textContent = t('calls.connecting');
    getMedia().then(function (stream) { if (!CALL) return; CALL.stream = stream; buildPC(); pollSignals(); }).catch(function () {
      toast(t('calls.noMedia')); hangup();
    });
  });
}

function hangup() {
  if (CALL) api('/api/calls', { action: 'end', id: CALL.id });
  endCallLocal();
  show('s-calls');
  renderCalls();
}

function endCallLocal() {
  clearInterval(CALLPOLL); clearInterval(CALLTIMER);
  if (CALL) {
    if (CALL.stream) CALL.stream.getTracks().forEach(function (tr) { try { tr.stop(); } catch (e) {} });
    if (CALL.pc) { try { CALL.pc.close(); } catch (e) {} }
  }
  var rem = $('callRemote'); if (rem) rem.srcObject = null;
  var loc = $('callLocal'); if (loc) loc.srcObject = null;
  CALL = null;
  if (CURSCREEN === 's-call') show('s-calls');
  renderCalls();
}

/* ring check while the app is open */
setInterval(function () {
  if (CALL || INCOMING) return;
  if (document.hidden) return;
  api('/api/calls').then(function (r) {
    if (r.ok && r.d.incoming) showIncoming(r.d.incoming);
  });
}, 6000);

/* ---------- sheet ---------- */
function openSheet(html) {
  $('sheet').innerHTML = html;
  $('sheetWrap').className = 'sheetwrap on';
  document.body.classList.add('sheetopen');
  if (!POPPING) layerPush('sheet', function () { $('sheetWrap').className = 'sheetwrap'; });
}
function closeSheet() { $('sheetWrap').className = 'sheetwrap'; document.body.classList.remove('sheetopen'); layerClose('sheet'); }
function sheetHead(title) {
  return '<div class="shead"><b>' + E(title) + '</b><button class="x" id="shX">' + IC.close(20) + '</button></div>';
}
function bindSheetClose() { var x = $('shX'); if (x) x.onclick = closeSheet; }
function askSheet(text, onYes, yesLabel) {
  var ar = LANG === 'ar';
  var h = '<div class="askwrap"><b>' + E(text) + '</b><div class="askrow">' +
    '<button class="btn ghost" id="askNo">' + E(ar ? 'إلغاء' : 'Cancel') + '</button>' +
    '<button class="btn danger" id="askYes">' + E(yesLabel || (ar ? 'احذف' : 'Delete')) + '</button></div></div>';
  openSheet(h); bindSheetClose();
  var y = $('askYes'), n = $('askNo');
  if (y) y.onclick = function () { closeSheet(); setTimeout(function () { onYes(); }, 140); };
  if (n) n.onclick = function () { closeSheet(); };
}

/* ---------- thread ---------- */
var SNAP_PAINTED = false;
var OLDER_BUSY = false, OLDER_DONE = false;
function firstMsgId() { var b = document.querySelector('#msgs .bub'); return b ? Number(b.getAttribute('data-mid')) : 0; }
function prependMsgs(list) {
  if (!list || !list.length) return;
  var box = $('msgs');
  var keep = box.scrollHeight - box.scrollTop;
  var h = '', prev = '';
  for (var j = 0; j < list.length; j++) {
    var m = list[j];
    MSG_MAP[m.id] = m;
    var dl = dayLabel(m.created_at);
    if (dl !== prev) { h += '<div class="daysep"><span>' + E(dl) + '</span></div>'; prev = dl; }
    h += msgHTML(m);
  }
  box.insertAdjacentHTML('afterbegin', h);
  box.scrollTop = box.scrollHeight - keep;
  bindMsgs();
}
function loadOlder() {
  if (!CUR || OLDER_BUSY || OLDER_DONE) return;
  var fid = firstMsgId();
  if (!fid) return;
  OLDER_BUSY = true;
  var url = CUR.type === 'group' ? '/api/groups?id=' + CUR.id + '&before=' + fid : '/api/chat?id=' + CUR.id + '&before=' + fid;
  api(url, undefined, unlockedTok()).then(function (r) {
    OLDER_BUSY = false;
    if (!r.ok || !r.d) return;
    var list = r.d.messages || [];
    if (list.length < 30) OLDER_DONE = true;
    prependMsgs(list);
  });
}
var APP_VER = '96';
function purgeStaleThreads() {
  try {
    if (localStorage.getItem('kc_ver') === APP_VER) return;
    var ks = [], i;
    for (i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i);
      if (k && k.indexOf('kc_th_') === 0) ks.push(k);
    }
    for (i = 0; i < ks.length; i++) localStorage.removeItem(ks[i]);
    localStorage.setItem('kc_ver', APP_VER);
  } catch (e) {}
}
purgeStaleThreads();
function snapMsgs() {
  var acc = [], k;
  for (k in MSG_MAP) acc.push(MSG_MAP[k]);
  acc.sort(function (a, b) { return (a.created_at || 0) - (b.created_at || 0); });
  return acc.slice(-40);
}
function paintThreadSnapshot(s) {
  CUR = { id: s.id, type: s.type || 'chat' };
  LAST_ID = 0; MSG_MAP = {};
  $('msgs').innerHTML = '';
  if (s.other && $('thName')) {
    $('thName').innerHTML = E(s.other.name || '') + V(s.other);
    var tav1 = $('thAv'); if (tav1) tav1.outerHTML = avHTML(s.other.name, s.other.username, s.other.avatar_id, 'sm').replace('<div class="', '<div id="thAv" class="');
  }
  if (s.type === 'group') {
    $('thName').textContent = (s.group && s.group.name) || '';
    $('thAv').outerHTML = '<div id="thAv" class="av sm gav">' + IC.people(20) + '</div>';
  }
  paintTheme(s.theme, s.wall);
  paintFx(s.fx);
  appendMsgs(s.messages || [], s.ticks || [], s.receipts);
  if (s.last_id) LAST_ID = s.last_id;
  SNAP_PAINTED = true;
  pmark('thread');
}
function openChat(id, username) {
  UNREAD_DIV = 0;
  bindToBottom();
  if (id) { var ur = rowFind('c', id); if (ur && ur.unread > 0) UNREAD_DIV = ur.unread; }
  draftSaveNow();
  stopPoll();
  mnClose();
  vroomStop();
  OLDER_BUSY = false; OLDER_DONE = false;
  if (id) {
    var snap = cacheGet('kc_th_' + id);
    if (snap && UNREAD_DIV > 0) snap = null;
    if (snap && (!snap.messages || !snap.messages.length)) snap = null;
    if (snap) { paintThreadSnapshot(snap); show('s-thread', true); }
  }
  var go = id ? Promise.resolve({ ok: true, d: { id: id } }) : api('/api/chats', { username: username });
  go.then(function (r) {
    if (!r.ok || !r.d.id) { toast((r.d && r.d.message) || t('common.error')); return; }
    CUR = { id: r.d.id, type: 'chat' };
    if (r.d.id) loadPin(r.d.id);
    if (!SNAP_PAINTED) { LAST_ID = 0; MSG_MAP = {}; $('msgs').innerHTML = ''; }
    $('qPeople').value = ''; $('peopleResults').innerHTML = '';
    show('s-thread', true);
    draftRestore();
    loadThread(!SNAP_PAINTED);
    SNAP_PAINTED = false;
    startPoll(r.d.id);
  });
}
function unlockedTok() { return (CUR && UNLOCK[CUR.id]) || ''; }
function loadThread(reset) {
  if (!CUR) return;
  if (CUR.type === 'group') { loadGroup(reset); return; }
  var mySeq = ++THREADSEQ, myId = CUR.id;
  var q = '/api/chat?id=' + myId + (reset ? '' : '&after=' + LAST_ID);
  api(q, undefined, unlockedTok()).then(function (r) {
    if (mySeq !== THREADSEQ || !CUR || CUR.id !== myId || CUR.type !== 'chat') return;
    if (r.status === 423) { askPin(); return; }
    if (!r.ok) return;
    var d = r.d;
    CUR.data = d;
    $('thName').innerHTML = E(d.other.name) + (d.vanish_secs ? ' ' + IC.clock(13) : '') + (d.mute ? ' ' + IC.bellOff(13) : '') + V(d.other);
    paintVanish(d.vanish_secs);
    var tav2 = $('thAv'); if (tav2) tav2.outerHTML = avHTML(d.other.name, d.other.username, d.other.avatar_id, 'sm').replace('<div class="', '<div id="thAv" class="');
    paintSub(d.presence, d.other);
    $('thName').onclick = function () { chatInfo(); };
    if (d.blocked) $('blockBar').className = 'schedbar'; else $('blockBar').className = 'schedbar hidden';
    if (d.blocked) $('blockBar').innerHTML = '<span>' + E(t('blocked.self')) + '</span><button id="unblk" class="mini">' + E(t('blocked.unblock')) + '</button>';
    var ub = $('unblk'); if (ub) ub.onclick = function () { setBlock(d.other.id, false); };
    paintSched(d.scheduled || []);
    paintTheme(d.theme, d.wall);
    paintFx(d.fx);
    if (reset && !SNAP_PAINTED) { LAST_ID = 0; $('msgs').innerHTML = ''; MSG_MAP = {}; }
    appendMsgs(d.messages || [], d.ticks || [], d.receipts);
    loadOrders(myId);
    applyEdits(d.edits || []);
    var hadDiv = reset && !SNAP_PAINTED && UNREAD_DIV > 0 && markUnreadDiv(UNREAD_DIV);
    UNREAD_DIV = 0;
    if (!hadDiv) scrollMsgsBottom(reset || SNAP_PAINTED);
    if (!reset && !(d.messages || []).length) { /* nothing new */ }
    if (reset && !(d.messages || []).length) {
      $('msgs').innerHTML = '<div class="empty inthread"><div class="ico">' + IC.chat(42) + '</div><b>' + E(t('thread.startTitle')) + '</b><p>' + E(t('thread.startBody')) + '</p></div>';
    }
    if (d.last_id) LAST_ID = Math.max(LAST_ID, d.last_id);
    cacheSet('kc_th_' + CUR.id, { id: CUR.id, type: 'chat', other: d.other, theme: d.theme, wall: d.wall, fx: d.fx, blocked: d.blocked, messages: snapMsgs(), ticks: d.ticks, last_id: LAST_ID });
    outboxRestore(myId, 'c');
    outboxFlush();
    applyPreply();
  });
}
function openGroup(id) {
  bindToBottom();
  draftSaveNow();
  mnClose();
  vroomStop();
  stopPoll();
  OLDER_BUSY = false; OLDER_DONE = false;
  var snap = cacheGet('kc_th_' + id);
  if (snap && (!snap.messages || !snap.messages.length)) snap = null;
  SNAP_PAINTED = false;
  CUR = { id: id, type: 'group' };
  if (snap) { paintThreadSnapshot(snap); show('s-thread', true); }
  else { LAST_ID = 0; MSG_MAP = {}; $('msgs').innerHTML = ''; show('s-thread', true); }
  draftRestore();
  loadGroup(!SNAP_PAINTED);
  SNAP_PAINTED = false;
  scrollMsgsBottom(true);
  startPoll(id);
  vroomStart();
}
function loadGroup(reset) {
  if (!CUR) return;
  var mySeq = ++THREADSEQ, myId = CUR.id;
  var q = '/api/groups?id=' + myId + (reset ? '' : '&after=' + LAST_ID);
  api(q).then(function (r) {
    if (mySeq !== THREADSEQ || !CUR || CUR.id !== myId || CUR.type !== 'group') return;
    if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); show('s-chats'); return; }
    var d = r.d;
    CUR.data = d;
    var g = d.group;
    $('thName').innerHTML = E(g.name) + (d.mute ? ' ' + IC.bellOff(14) : '');
    $('thAv').outerHTML = '<div id="thAv" class="av sm gav">' + IC.people(20) + '</div>';
    $('thSub').textContent = g.members.length + ' ' + t('groups.membersN') + ' · ' + g.members.slice(0, 3).map(function (m) { return m.name; }).join(', ');
    paintTheme('', d.wall || '');
    paintPinBar(d.pin || null);
    paintFx(d.fx || '');
    $('thName').onclick = groupInfo;
    $('blockBar').className = 'schedbar hidden';
    $('schedBar').className = 'schedbar hidden';
    paintTheme('', '');
    if (reset) { LAST_ID = 0; $('msgs').innerHTML = ''; MSG_MAP = {}; }
    appendMsgs(d.messages || [], null, true);
    if (document.querySelector('.livecard')) liveTickStart();
    applyEdits(d.edits);
    scrollMsgsBottom(reset || SNAP_PAINTED);
    if (d.hidden_ids && d.hidden_ids.length) {
      for (var hi = 0; hi < d.hidden_ids.length; hi++) {
        var hEl = document.querySelector('#msgs .bub[data-mid="' + d.hidden_ids[hi] + '"]');
        if (hEl) hEl.parentNode.removeChild(hEl);
        delete MSG_MAP[d.hidden_ids[hi]];
      }
    }
    if (reset && !(d.messages || []).length) {
      $('msgs').innerHTML = '<div class="empty inthread"><div class="ico">' + IC.people(42) + '</div><b>' + E(g.name) + '</b><p>' + E(t('thread.startBody')) + '</p></div>';
    }
    if (d.last_id) LAST_ID = Math.max(LAST_ID, d.last_id);
    cacheSet('kc_th_' + CUR.id, { id: CUR.id, type: 'group', group: { name: g.name }, messages: snapMsgs(), last_id: LAST_ID });
    outboxRestore(myId, 'g');
    outboxFlush();
  });
}
var GTAB = 'members', GSEARCH = '', GSHOWALL = false;
function groupInfo() {
  if (!CUR || !CUR.data) return;
  GTAB = 'members'; GSEARCH = ''; GSHOWALL = false;
  paintGroupSheet();
}
function groupMembersHTML(g, ar) {
  var q = GSEARCH.trim().toLowerCase(), list = [], i;
  for (i = 0; i < g.members.length; i++) {
    var m = g.members[i];
    if (q && String(m.name || '').toLowerCase().indexOf(q) < 0 && String(m.username || '').toLowerCase().indexOf(q) < 0) continue;
    list.push(m);
  }
  var shown = GSHOWALL ? list : list.slice(0, 10);
  var h = '';
  for (i = 0; i < shown.length; i++) {
    var x = shown[i], me = x.id === ME.id, pres = '';
    if (!me) {
      if (x.online) pres = ar ? 'متصل الآن' : 'online now';
      else if (x.hidden) pres = ar ? 'آخر ظهور مخفي' : 'last seen hidden';
      else if (x.last_seen) pres = (ar ? 'آخر ظهور ' : 'last seen ') + ago(x.last_seen);
    }
    h += '<button class="gmem" data-gm="' + x.id + '" data-un="' + E(x.username) + '">' +
      avHTML(x.name, x.username, x.avatar_id, 'sm') +
      '<span class="gname">' + E(me ? (ar ? 'أنت' : 'You') : x.name) + V(x) + '<i class="gun">@' + E(x.username) + '</i>' +
      (pres ? '<i class="gpres' + (x.online ? ' on' : '') + '">' + E(pres) + '</i>' : '') + '</span>' +
      (x.role === 'owner' ? '<span class="gtag">' + E(ar ? 'أدمن' : 'Admin') + '</span>' : '') +
      '</button>';
  }
  if (!shown.length) h += '<div class="hint">' + E(ar ? 'لا يوجد عضو بهذا الاسم' : 'No member with that name') + '</div>';
  if (!GSHOWALL && list.length > shown.length) h += '<button class="gmore" id="gAll">' + E(ar ? 'عرض كل الأعضاء (' + list.length + ')' : 'See all (' + list.length + ')') + '</button>';
  return h;
}
function paintGroupSheet() {
  var g = CUR.data.group, owner = g.owner_id === ME.id, ar = LANG === 'ar';
  var h = '<div class="gsheet"><div class="ghead2">' +
    '<div class="gav-lg">' + IC.people(26) + '</div>' +
    '<div class="ginfo"><b>' + E(g.name) + '</b><small>' + E(g.members.length + ' ' + t('groups.membersN')) + '</small></div>' +
    '<button class="gx" id="gClose">' + IC.close(18) + '</button></div>';
  h += '<div class="gquick">';
  if (owner) {
    h += '<button class="gq" data-ga="add"><span class="gqi">' + IC.plus(19) + '</span><span>' + E(t('groups.add')) + '</span></button>';
    h += '<button class="gq" data-ga="rename"><span class="gqi">' + IC.pencil(19) + '</span><span>' + E(t('groups.rename')) + '</span></button>';
  }
  h += '<button class="gq" data-ga="gcall"><span class="gqi">' + IC.phone(19) + '</span><span>' + E(ar ? 'مكالمة جماعية' : 'Group call') + '</span></button>';
  h += '<button class="gq" data-ga="gcallv"><span class="gqi">' + IC.image(19) + '</span><span>' + E(ar ? 'مكالمة فيديو جماعية' : 'Group video call') + '</span></button>';
  h += '<button class="gq" data-ga="events"><span class="gqi">' + IC.clock(19) + '</span><span>' + E(ar ? 'مناسبات' : 'Events') + '</span></button>';
  if (owner) h += '<button class="gq" data-ga="family"><span class="gqi">' + IC.lock(19) + '</span><span>' + E(ar ? 'لمة العيلة' : 'Family circle') + '</span></button>';
  if (owner || !g.closed) h += '<button class="gq" data-ga="invite"><span class="gqi">' + IC.link(19) + '</span><span>' + E(ar ? 'دعوة برابط' : 'Invite link') + '</span></button>';
  h += '<button class="gq" data-ga="leave"><span class="gqi bad">' + IC.logout(19) + '</span><span>' + E(t('groups.leave')) + '</span></button></div>';
  h += '<div class="gtabs"><button data-gt="members" class="' + (GTAB === 'members' ? 'on' : '') + '">' + E(ar ? 'الأعضاء' : 'Members') + '</button>' +
    '<button data-gt="settings" class="' + (GTAB === 'settings' ? 'on' : '') + '">' + E(ar ? 'الإعدادات' : 'Settings') + '</button></div>';
  if (GTAB === 'members') {
    h += '<div class="gbar"><span class="gnum">' + E(String(g.members.length)) + ' ' + E(t('groups.membersN')) + '</span>' +
      '<label class="gsearch">' + IC.search(15) + '<input id="gFind" value="' + E(GSEARCH) + '" placeholder="' + E(ar ? 'بحث' : 'Search') + '"></label></div>';
    h += '<div class="glist" id="gList">' + groupMembersHTML(g, ar) + '</div>';
  } else {
    h += '<div class="gset">' +
      '<div class="grow"><span class="gri">' + IC.people(18) + '</span><div><b>' + E(ar ? 'الأعضاء' : 'Members') + '</b><small>' + E(g.members.length + ' ' + t('groups.membersN')) + '</small></div></div>' +
      '<div class="grow"><span class="gri">' + IC.clock(18) + '</span><div><b>' + E(ar ? 'تاريخ الإنشاء' : 'Created') + '</b><small>' + E(g.created_at ? dayLabel(g.created_at) : '—') + '</small></div></div>' +
      '<div class="grow"><span class="gri">' + IC.lock(18) + '</span><div><b>' + E(ar ? 'الخصوصية' : 'Privacy') + '</b><small>' + E(ar ? 'الأعضاء فقط يقرأون الرسائل' : 'Only members read the messages') + '</small></div></div>' +
      '<button class="grow" data-gc="fx"><span class="gri">' + IC.sparkle(18) + '</span><div><b>' + E(ar ? 'مؤثرات المحادثة' : 'Chat effects') + '</b><small>' + E(fxName(CUR.data.fx)) + '</small></div></button>' +
      '<button class="grow" data-gc="summary"><span class="gri">' + IC.sparkle(18) + '</span><div><b>ملخص ما فاتك</b><small>' + E(ar ? 'آخر ٦٠ رسالة في خمس نقاط' : 'Last 60 messages in 5 points') + '</small></div></button>' +
      '<button class="grow" data-gc="mute"><span class="gri">' + IC.bellOff(18) + '</span><div><b>' + E(isMuted(CUR.data) ? (ar ? 'إلغاء كتم الإشعارات' : 'Unmute notifications') : (ar ? 'كتم الإشعارات' : 'Mute notifications')) + '</b><small>' + E(isMuted(CUR.data) ? muteLabel(CUR.data.mute_until) : (ar ? 'إشعارات المجموعة مفعّلة' : 'Group notifications on')) + '</small></div></button>' +
      '<button class="grow" data-gc="wall"><span class="gri">' + IC.image(18) + '</span><div><b>' + E(t('menu.wall')) + '</b><small>' + E(ar ? 'تخصيص خلفية المجموعة' : 'Group wallpaper') + '</small></div></button>' +
      '</div>';
  }
  h += '</div>';
  openSheet(h); bindSheetClose();
  bindGroupSheet(g, owner);
}
function bindGroupSheet(g, owner) {
  var c = $('gClose'); if (c) c.onclick = closeSheet;
  var ts = $('sheet').querySelectorAll('[data-gt]');
  for (var i = 0; i < ts.length; i++) {
    ts[i].onclick = function () { GTAB = this.getAttribute('data-gt'); paintGroupSheet(); };
  }
  var f = $('gFind');
  if (f) f.oninput = function () {
    GSEARCH = this.value;
    var l = $('gList'); if (l) l.innerHTML = groupMembersHTML(g, LANG === 'ar');
    bindGroupMembers();
  };
  bindGroupMembers();
  var gcs = $('sheet').querySelectorAll('[data-gc]');
  for (var gi = 0; gi < gcs.length; gi++) {
    gcs[gi].onclick = function () {
      var k = this.getAttribute('data-gc');
      if (k === 'summary') { closeSheet(); setTimeout(summarySheet, 240); } else if (k === 'mute') { closeSheet(); setTimeout(muteSheet, 220); } else if (k === 'fx') fxSheet(); else wallSheet();
    };
  }
  var bs = $('sheet').querySelectorAll('[data-ga]');
  for (var j = 0; j < bs.length; j++) {
    bs[j].onclick = function () {
      var a = this.getAttribute('data-ga');
      if (a === 'add') { closeSheet(); addMembersSheet(); }
      if (a === 'gcall') { var cid = CUR.id; closeSheet(); setTimeout(function () { gcStart(cid, 'audio'); }, 340); }
      if (a === 'gcallv') { var cid2 = CUR.id; closeSheet(); setTimeout(function () { gcStart(cid2, 'video'); }, 340); }
      if (a === 'invite') { closeSheet(); setTimeout(function () { inviteSheet(); }, 340); }
      if (a === 'family') { closeSheet(); setTimeout(function () { familySheet(); }, 340); }
      if (a === 'events') { closeSheet(); setTimeout(openGroupEvents, 260); }
      if (a === 'rename') {
        closeSheet();
        var hh = sheetHead(t('groups.rename'));
        hh += '<div class="sbody"><input id="gN" maxlength="40" value="' + E(g.name) + '"><button class="btn" id="gNgo">' + E(t('pin.save')) + '</button></div>';
        openSheet(hh); bindSheetClose();
        $('gNgo').onclick = function () {
          api('/api/groups', { action: 'rename', id: CUR.id, name: $('gN').value }).then(function (r2) {
            if (!r2.ok) { toast((r2.d && r2.d.message) || t('common.error')); return; }
            closeSheet(); loadThread(true); loadGroups();
          });
        };
      }
      if (a === 'leave') {
        api('/api/groups', { action: 'leave', id: CUR.id }).then(function () {
          closeSheet(); stopPoll(); show('s-chats'); loadChats(); loadGroups();
        });
      }
    };
  }
}
var GEV = { list: [] };
function gevWhen(ts) { return dayLabel(ts) + ' · ' + tClock(ts); }
function openGroupEvents() {
  if (!CUR || CUR.type !== 'group') return;
  var ar = LANG === 'ar';
  var h = sheetHead(ar ? 'مناسبات الجروب' : 'Group events') +
    '<div class="sbody" id="gevBody"><div class="hint">' + E(ar ? 'بتحميل…' : 'Loading…') + '</div></div>';
  openSheet(h); bindSheetClose();
  gevLoad();
}
function gevLoad() {
  if (!CUR || CUR.type !== 'group') return;
  var gid = CUR.id;
  api('/api/group-events?group=' + gid).then(function (r) {
    if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
    if (!CUR || CUR.id !== gid) return;
    GEV.list = r.d.events || [];
    paintGroupEvents();
  });
}
function paintGroupEvents() {
  var ar = LANG === 'ar', box = $('gevBody');
  if (!box) return;
  var now = Date.now(), h = '';
  h += '<button class="btn gevnew" id="gevNew">' + E(ar ? '+ مناسبة جديدة' : '+ New event') + '</button>';
  var shown = 0;
  for (var i = 0; i < GEV.list.length; i++) {
    var e = GEV.list[i];
    var past = e.at < now - 60 * 60 * 1000;
    var mine = e.mine;
    h += '<div class="gecard' + (past ? ' past' : '') + '">' +
      '<div class="getop"><b>' + E(e.title) + '</b>' + (e.creator_id === ME.id ? '<button class="gex" data-gevx="' + e.id + '" aria-label="' + E(ar ? 'إلغاء' : 'Cancel') + '">' + IC.close(15) + '</button>' : '') + '</div>' +
      '<div class="gew">' + IC.clock(14) + '<span>' + E(gevWhen(e.at)) + '</span></div>' +
      (e.place ? '<div class="gew"><span>' + E(e.place) + '</span></div>' : '') +
      '<div class="gersvp">' +
        '<button class="gerv' + (mine === 'yes' ? ' on' : '') + '" data-gev="' + e.id + '" data-ans="yes">' + E(ar ? 'جاي' : 'Going') + ' <b>' + E(String(e.n_yes)) + '</b></button>' +
        '<button class="gerv' + (mine === 'no' ? ' on no' : '') + '" data-gev="' + e.id + '" data-ans="no">' + E(ar ? 'لن أحضر' : 'Not going') + ' <b>' + E(String(e.n_no)) + '</b></button>' +
      '</div>' +
      (e.yes.length ? '<div class="gewho">' + E((ar ? 'جاي: ' : 'Going: ') + e.yes.slice(0, 6).map(function (x) { return x.name; }).join('، ') + (e.yes.length > 6 ? ' +' + (e.yes.length - 6) : '')) + '</div>' : '') +
      '<div class="gewsub">' + E((ar ? 'أنشأها ' : 'By ') + e.creator_name) + '</div>' +
      '</div>';
    shown++;
  }
  if (!shown) h += '<div class="hint">' + E(ar ? 'لا توجد مناسبات بعد. أنشئ أول مناسبة.' : 'No events yet. Create the first one.') + '</div>';
  box.innerHTML = h;
  var nb = $('gevNew'); if (nb) nb.onclick = openGroupEventForm;
  var bs = box.querySelectorAll('[data-gev]');
  for (var j = 0; j < bs.length; j++) bs[j].onclick = function () {
    var eid = Number(this.getAttribute('data-gev')), ans = this.getAttribute('data-ans');
    var cur = null, k;
    for (k = 0; k < GEV.list.length; k++) if (GEV.list[k].id === eid) cur = GEV.list[k];
    var next = (cur && cur.mine === ans) ? 'none' : ans;
    gevRsvp(eid, next);
  };
  var xs = box.querySelectorAll('[data-gevx]');
  for (var z = 0; z < xs.length; z++) xs[z].onclick = function () {
    var eid = Number(this.getAttribute('data-gevx'));
    askSheet(ar ? 'تلغي المناسبة دي؟' : 'Cancel this event?', function () {
      api('/api/group-events', { group: CUR.id, action: 'cancel', event: eid }).then(function (r) {
        if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
        GEV.list = r.d.events || []; paintGroupEvents(); closeSheet();
        setTimeout(openGroupEvents, 200);
      });
    }, ar ? 'إلغاء المناسبة' : 'Cancel event');
  };
}
function gevRsvp(eid, ans) {
  if (!CUR || CUR.type !== 'group') return;
  api('/api/group-events', { group: CUR.id, action: 'rsvp', event: eid, answer: ans }).then(function (r) {
    if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
    GEV.list = r.d.events || [];
    paintGroupEvents();
  });
}
function openGroupEventForm() {
  var ar = LANG === 'ar';
  var d = new Date(Date.now() + 60 * 60 * 1000);
  var dd = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  var tt = pad(d.getHours()) + ':' + pad(d.getMinutes());
  var h = sheetHead(ar ? 'مناسبة جديدة' : 'New event') + '<div class="sbody">' +
    '<label class="flab">' + E(ar ? 'اسم المناسبة' : 'Event name') + '</label>' +
    '<input id="gevT" maxlength="60" placeholder="' + E(ar ? 'مثلاً: عشاء العيلة' : 'e.g. Family dinner') + '">' +
    '<label class="flab">' + E(ar ? 'التاريخ' : 'Date') + '</label>' +
    '<input id="gevD" type="date" value="' + dd + '">' +
    '<label class="flab">' + E(ar ? 'الوقت' : 'Time') + '</label>' +
    '<input id="gevH" type="time" value="' + tt + '">' +
    '<label class="flab">' + E(ar ? 'المكان (اختياري)' : 'Place (optional)') + '</label>' +
    '<input id="gevP" maxlength="80" placeholder="' + E(ar ? 'مثلاً: بيت منى' : 'e.g. Mona\'s place') + '">' +
    '<button class="btn" id="gevGo">' + E(ar ? 'حفظ المناسبة' : 'Save event') + '</button></div>';
  openSheet(h); bindSheetClose();
  var go = $('gevGo');
  go.onclick = function () {
    var title = ($('gevT').value || '').trim();
    var dv = $('gevD').value, tv = $('gevH').value;
    var place = ($('gevP').value || '').trim();
    if (title.length < 2) { toast(ar ? 'اكتب اسم المناسبة' : 'Type the event name'); return; }
    if (!dv || !tv) { toast(ar ? 'اختار التاريخ والوقت' : 'Pick date and time'); return; }
    var ts = new Date(dv + 'T' + tv + ':00').getTime();
    if (!ts) { toast(ar ? 'التاريخ غير صحيح' : 'Invalid date'); return; }
    go.disabled = true;
    api('/api/group-events', { group: CUR.id, action: 'create', title: title, at: ts, place: place }).then(function (r) {
      go.disabled = false;
      if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
      GEV.list = r.d.events || [];
      toast(ar ? 'المناسبة اتضافت' : 'Event added');
      closeSheet();
      setTimeout(openGroupEvents, 220);
    });
  };
}
function bindGroupMembers() {
  var ms = $('sheet').querySelectorAll('[data-gm]');
  for (var i = 0; i < ms.length; i++) {
    ms[i].onclick = function () {
      var un = this.getAttribute('data-un');
      closeSheet();
      if (un) openUser(un);
    };
  }
  var a = $('gAll');
  if (a) a.onclick = function () { GSHOWALL = true; paintGroupSheet(); };
}
function addMembersSheet() {
  var inGroup = {};
  for (var i = 0; i < CUR.data.group.members.length; i++) inGroup[CUR.data.group.members[i].id] = 1;
  var h = sheetHead(t('groups.add'));
  h += '<div class="shlist">';
  var any = false;
  for (var j = 0; j < CHATS.length; j++) {
    var c = CHATS[j];
    if (inGroup[c.other_id]) continue;
    any = true;
    h += '<button data-add="' + c.other_id + '">' + IC.plus(18) + '<span>' + E(c.name) + '</span></button>';
  }
  if (!any) h += '<div class="sbody"><p class="note">' + E(t('contacts.emptyBody')) + '</p></div>';
  h += '</div>';
  openSheet(h); bindSheetClose();
  var bs = $('sheet').querySelectorAll('[data-add]');
  for (var k = 0; k < bs.length; k++) {
    bs[k].onclick = function () {
      var id = Number(this.getAttribute('data-add'));
      api('/api/groups', { action: 'add', id: CUR.id, user_id: id }).then(function (r) {
        if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
        closeSheet(); loadThread(true); toast(t('profile.saved'));
      });
    };
  }
}

/* ---------- broadcast lists ---------- */
function broadcastSheet() {
  var ar = LANG === 'ar';
  api('/api/broadcast').then(function (r) {
    var lists = (r.d && r.d.lists) || [];
    var h = sheetHead('' + E(ar ? 'قوايم البث' : 'Broadcast lists') + '');
    h += '<div class="sbody"><button class="btn ghost" id="bcNew" style="width:100%;margin-bottom:12px">+ ' + E(ar ? 'قايمة جديدة' : 'New list') + '</button><div id="bcList"></div></div>';
    openSheet(h); bindSheetClose();
    $('bcNew').onclick = newBroadcastSheet;
    paintBroadcast(lists);
  });
}
function paintBroadcast(lists) {
  var ar = LANG === 'ar';
  var box = $('bcList'); if (!box) return;
  if (!lists.length) { box.innerHTML = '<div class="hint">' + E(ar ? 'لا توجد قوائم بعد. القائمة ترسل رسالة واحدة لأشخاص كثيرين، كل واحد في محادثة خاصة منفصلة.' : 'No lists yet. A list sends one message to several people as separate private chats.') + '</div>'; return; }
  var h = '';
  for (var i = 0; i < lists.length; i++) {
    var l = lists[i];
    h += '<div class="row" style="margin:0 0 8px"><div class="av" style="background:var(--grad);color:#fff;border:0">' + E((l.name || '?')[0]) + '</div>' +
      '<div class="mid"><div class="top"><b>' + E(l.name) + '</b></div><div class="bot"><span class="prev">' + E(ar ? (arDigits(l.n) + ' شخص') : (l.n + ' people')) + '</span></div></div>' +
      '<button class="mini" data-bsend="' + l.id + '">' + E(ar ? 'ابعت' : 'Send') + '</button>' +
      '<button class="mini" data-bdel="' + l.id + '" style="margin-inline-start:6px">' + E(ar ? 'امسح' : 'Delete') + '</button></div>';
  }
  box.innerHTML = h;
  var s1 = box.querySelectorAll('[data-bsend]'), s2 = box.querySelectorAll('[data-bdel]');
  for (var j = 0; j < s1.length; j++) s1[j].onclick = function () { broadcastSendSheet(Number(this.getAttribute('data-bsend'))); };
  for (var k = 0; k < s2.length; k++) s2[k].onclick = function () {
    var id = Number(this.getAttribute('data-bdel'));
    api('/api/broadcast', {action: 'delete', id: id}).then(function () { toast(ar ? 'القايمة اتمسحت' : 'List deleted'); broadcastSheet(); });
  };
}
function newBroadcastSheet() {
  var ar = LANG === 'ar';
  var h = sheetHead('' + E(ar ? 'قايمة بث جديدة' : 'New broadcast list') + '');
  h += '<div class="sbody"><input id="bcName" placeholder="' + E(ar ? 'اسم القايمة' : 'List name') + '" style="width:100%;padding:12px 14px;border-radius:14px;border:1px solid var(--line);background:var(--bg);margin-bottom:10px">' +
    '<div class="hint" style="margin-bottom:8px">' + E(ar ? 'اختار الناس' : 'Pick people') + '</div><div id="bcPeople" style="max-height:46vh;overflow-y:auto"></div>' +
    '<button class="btn" id="bcSave" style="width:100%;margin-top:12px">' + E(ar ? 'اعمل القايمة' : 'Create list') + '</button></div>';
  openSheet(h); bindSheetClose();
  var h2 = '';
  for (var i = 0; i < CHATS.length; i++) {
    var c = CHATS[i];
    h2 += '<label class="row" style="margin:0 0 6px"><input type="checkbox" data-pick="' + c.id + '" style="width:20px;height:20px">' + avHTML(c.name, c.username, c.avatar_id) +
      '<div class="mid"><div class="top"><b>' + E(c.name) + '</b></div><div class="bot"><span class="prev">' + unameHTML(c.username) + '</span></div></div></label>';
  }
  $('bcPeople').innerHTML = h2 || '<div class="hint">' + E(ar ? 'ابدأ شات مع حد الأول، وبعدها هيظهر هنا.' : 'Start a chat with someone first, then they show up here.') + '</div>';
  $('bcSave').onclick = function () {
    var name = $('bcName').value.trim();
    var picks = [], bs = $('bcPeople').querySelectorAll('[data-pick]');
    for (var i = 0; i < bs.length; i++) if (bs[i].checked) picks.push(Number(bs[i].getAttribute('data-pick')));
    if (name.length < 2) { toast(ar ? 'اكتب اسم للقايمة' : 'Give the list a name'); return; }
    if (!picks.length) { toast(ar ? 'اختار شخص واحد على الأقل' : 'Pick at least one person'); return; }
    api('/api/broadcast', {action: 'create', name: name, members: picks}).then(function (r) {
      if (!r.ok) { toast(r.error || (ar ? 'معرفتش أعملها' : 'Could not create')); return; }
      toast(ar ? 'القايمة اتعملت' : 'List created'); broadcastSheet();
    });
  };
}
function broadcastSendSheet(id) {
  var ar = LANG === 'ar';
  var h = sheetHead('' + E(ar ? 'ابعت للقايمة' : 'Send to list') + '');
  h += '<div class="sbody"><textarea id="bcBody" rows="3" placeholder="' + E(ar ? 'الرسالة' : 'Message') + '" style="width:100%;padding:12px 14px;border-radius:14px;border:1px solid var(--line);background:var(--bg)"></textarea>' +
    '<button class="btn" id="bcGo" style="width:100%;margin-top:12px">' + E(ar ? 'ابعت' : 'Send') + '</button>' +
    '<div class="hint" style="margin-top:10px">' + E(ar ? 'يصل كل واحد في محادثة خاصة منفصلة. من حظرك سيُستثنى.' : 'Each person gets it as a normal private chat, one by one. People who blocked you are skipped.') + '</div></div>';
  openSheet(h); bindSheetClose();
  $('bcGo').onclick = function () {
    var body = $('bcBody').value.trim(); if (!body) { toast(ar ? 'اكتب الرسالة الأول' : 'Write the message first'); return; }
    api('/api/broadcast', {action: 'send', id: id, body: body}).then(function (r) {
      if (!r.ok) { toast(r.error || (ar ? 'معرفتش أبعت' : 'Failed')); return; }
      closeSheet(); toast(ar ? ('اتبعتت لـ' + arDigits(r.d.sent) + (r.d.skipped ? ' و' + arDigits(r.d.skipped) + ' اتخطّوا' : '')) : ('Sent to ' + r.d.sent + (r.d.skipped ? ', skipped ' + r.d.skipped : '')));
      loadChats();
    });
  };
}

var FABOPEN = false;
function renderFabMenu() {
  var box = $('fabMenu'); if (!box) return;
  var map = [['contacts', 'nav.contacts', IC.user(20)], ['group', 'new.group', IC.people(20)], ['chat', 'new.chat', IC.chat(20)], ['bcast', 'new.bcast', IC.send(20)]];
  var bs = box.querySelectorAll('.fbit');
  for (var i = 0; i < bs.length; i++) {
    var m = map[i]; if (!m) continue;
    bs[i].innerHTML = m[2] + '<span class="flbl">' + E(t(m[1])) + '</span>';
    bs[i].setAttribute('aria-label', t(m[1]));
    bs[i].onclick = fabAct(m[0]);
  }
}
function fabAct(kind) {
  return function () {
    closeFab();
    if (kind === 'contacts') { show('s-contacts'); renderContacts(); }
    if (kind === 'group') newGroupSheet();
    if (kind === 'chat') { show('s-chats'); setTimeout(function () { var q = $('qPeople'); if (q) q.focus(); }, 160); }
    if (kind === 'bcast') broadcastSheet();
  };
}
function toggleFab() { if (FABOPEN) closeFab(); else openFab(); }
function openFab() {
  if (FABOPEN) return;
  FABOPEN = true;
  $('fabMenu').className = 'fabmenu on';
  $('fabBg').className = 'fabbg on';
  document.body.classList.add('fabopen');
  var fb = $('fabNew'); if (fb) { fb.innerHTML = IC.close(24); fb.className = 'fab open'; }
  layerPush('fab', function () { closeFab(true); });
}
function closeFab(fromPop) {
  if (!FABOPEN) return;
  FABOPEN = false;
  var m = $('fabMenu'); if (m) m.className = 'fabmenu';
  var bg = $('fabBg'); if (bg) bg.className = 'fabbg';
  document.body.classList.remove('fabopen');
  var fb = $('fabNew'); if (fb) { fb.innerHTML = IC.plus(25); fb.className = 'fab'; }
  if (!fromPop) layerClose('fab');
}

function newSheet() {
  var h = sheetHead(t('new.title'));
  h += '<div class="shlist"><button data-n="contacts">' + IC.user(20) + '<span>' + E(t('nav.contacts')) + '</span></button>' +
    '<button data-n="group">' + IC.people(20) + '<span>' + E(t('new.group')) + '</span></button>' +
    '<button data-n="chat">' + IC.chat(20) + '<span>' + E(t('new.chat')) + '</span></button>' +
    '<button data-n="bcast">' + IC.send(20) + '<span>' + E(t('new.bcast')) + '</span></button>' +
    '<button data-n="post">' + IC.chat(20) + '<span>' + E(LANG === 'ar' ? 'كتابة منشور' : 'Write a post') + '</span></button>' +
    '<button data-n="idea">' + IC.people(20) + '<span>' + E(LANG === 'ar' ? 'اسأل فكرة' : 'Ask an idea') + '</span></button>' +
    '<button data-n="event">' + IC.clock(20) + '<span>' + E(LANG === 'ar' ? 'نشر مناسبة' : 'Post an event') + '</span></button>' +
    '<button data-n="live">' + IC.play(20) + '<span>' + E(LANG === 'ar' ? 'بث مباشر' : 'Go live') + '</span></button></div>';
  openSheet(h); bindSheetClose();
  var bs = $('sheet').querySelectorAll('[data-n]');
  for (var i = 0; i < bs.length; i++) {
    bs[i].onclick = function () {
      var a = this.getAttribute('data-n'); closeSheet();
      if (a === 'contacts') { show('s-contacts'); renderContacts(); }
      if (a === 'group') newGroupSheet();
      if (a === 'chat') { show('s-chats'); setTimeout(function () { $('qPeople').focus(); }, 150); }
      if (a === 'bcast') broadcastSheet();
      if (a === 'nearby') openNearby();
      if (a === 'post' || a === 'idea' || a === 'event' || a === 'live') { setTimeout(function () { reelPlusGo(a); }, 180); }
    };
  }
}
var NEARBY = { on: false, people: [], posts: [] };
function nbDist(p) {
  var ar = LANG === 'ar';
  if (p.km) return (ar ? arDigits(String(p.km)) : String(p.km)) + (ar ? ' كم' : ' km');
  return (ar ? arDigits(String(p.m || 100)) : String(p.m || 100)) + (ar ? ' متر' : ' m');
}
function openNearby() {
  var ar = LANG === 'ar';
  var h = sheetHead(ar ? 'قريب مني' : 'Nearby') + '<div class="sbody" id="nbBody"><div class="hint">' + E(ar ? 'بتحميل…' : 'Loading…') + '</div></div>';
  openSheet(h); bindSheetClose();
  nbLoad();
}
function nbLoad() {
  api('/api/nearby').then(function (r) {
    var box = $('nbBody'); if (!box) return;
    if (!r.ok) { box.innerHTML = '<p class="note">' + E((r.d && r.d.message) || t('common.error')) + '</p>'; return; }
    NEARBY.on = !!r.d.on; NEARBY.people = r.d.people || []; NEARBY.posts = r.d.posts || [];
    paintNearby();
  });
}
function paintNearby() {
  var ar = LANG === 'ar', box = $('nbBody'); if (!box) return;
  if (!NEARBY.on) {
    box.innerHTML = '<p class="note">' + E(ar
      ? 'عند تفعيل «قريب مني» نسجّل موقعك الحالي وقت التفعيل ونحتفظ به على السيرفر. ما يظهر للآخرين هو المسافة التقريبية بالكيلومتر فقط، لا موقعك ولا إحداثياتك. يُمسح الموقع تلقائيًا بعد ٦ ساعات، ويُمسح فورًا عند إيقاف «قريب مني».'
      : 'When you turn on Nearby we record your current location at that moment and keep it on the server. Other people only see an approximate distance in kilometres, never your spot or your coordinates. It is deleted automatically after 6 hours, and right away when you turn Nearby off.') + '</p>' +
      '<button class="btn" id="nbOn">' + E(ar ? 'فعّل قريب مني' : 'Turn on Nearby') + '</button>';
    var onb = $('nbOn'); if (onb) onb.onclick = nbEnable;
    return;
  }
  var h = '', i;
  if (NEARBY.people.length) {
    h += '<div class="sect">' + E(ar ? 'ناس قريبة منك' : 'People near you') + '<span class="gsc">' + E(String(NEARBY.people.length)) + '</span></div>';
    for (i = 0; i < NEARBY.people.length; i++) {
      var p = NEARBY.people[i];
      h += '<div class="row" data-nbu="' + E(p.username) + '">' + avHTML(p.name, p.username, p.avatar_id, 'sm') +
        '<div class="mid"><div class="top"><b>' + E(p.name) + '</b><span class="tm">' + E(nbDist(p)) + '</span></div>' +
        '<div class="bot"><span class="prev" dir="ltr">@' + E(p.username) + '</span></div></div></div>';
    }
  } else {
    h += '<p class="note">' + E(ar ? 'لا يوجد أحد قريب منك الآن. سيظهر هنا من يفعّل «قريب مني» بالقرب منك.' : 'Nobody nearby right now. Anyone around you who turns Nearby on shows up here.') + '</p>';
  }
  h += '<button class="btn ghost" id="nbOff">' + E(ar ? 'إيقاف قريب مني' : 'Turn off Nearby') + '</button>';
  box.innerHTML = h;
  var bs = box.querySelectorAll('[data-nbu]');
  for (var j = 0; j < bs.length; j++) bs[j].onclick = function () { var u = this.getAttribute('data-nbu'); closeSheet(); setTimeout(function () { openUser(u); }, 220); };
  var offb = $('nbOff'); if (offb) offb.onclick = function () {
    api('/api/nearby', { action: 'off' }).then(function () { NEARBY.on = false; NEARBY.people = []; NEARBY.posts = []; paintNearby(); toast(ar ? 'قريب مني اتوقف' : 'Nearby is off'); });
  };
}
function nbEnable() {
  var ar = LANG === 'ar';
  if (!navigator.geolocation) { toast(ar ? 'جهازك لا يدعم تحديد الموقع' : 'This device has no location'); return; }
  toast(ar ? 'بنجيب موقعك…' : 'Getting your location…');
  navigator.geolocation.getCurrentPosition(function (pos) {
    api('/api/nearby', { action: 'on', lat: pos.coords.latitude, lon: pos.coords.longitude, radius: 5000 }).then(function (r) {
      if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
      nbLoad();
    });
  }, function (err) {
    toast(err && err.code === 1
      ? (ar ? 'لازم تسمح للموقع من إعدادات المتصفح' : 'Allow location in your browser settings')
      : (ar ? 'لا نستطيع تحديد موقعك الآن' : 'Cannot get your location right now'));
  }, { enableHighAccuracy: false, timeout: 12000, maximumAge: 60000 });
}
function newGroupSheet() {
  var h = sheetHead(t('groups.new'));
  h += '<div class="sbody"><input id="ngName" maxlength="40" placeholder="' + E(t('groups.name')) + '"></div>';
  h += '<div class="sect">' + E(t('groups.members')) + '</div><div class="shlist">';
  for (var i = 0; i < CHATS.length; i++) {
    h += '<button data-pick="' + CHATS[i].other_id + '" class="pick"><i class="chk"></i><span>' + E(CHATS[i].name) + '</span></button>';
  }
  if (!CHATS.length) h += '<div class="sbody"><p class="note">' + E(t('contacts.emptyBody')) + '</p></div>';
  h += '</div><div class="sbody"><button class="btn" id="ngGo">' + E(t('groups.create')) + '</button></div>';
  h += '<div class="sbody"><button class="btn ghost" id="ngJoin">' + E(LANG === 'ar' ? 'لديك كود؟ انضم به' : 'Have a code? Join with it') + '</button></div>';
  openSheet(h); bindSheetClose();
  var picked = {};
  var bs = $('sheet').querySelectorAll('[data-pick]');
  for (var j = 0; j < bs.length; j++) {
    bs[j].onclick = function () {
      var id = Number(this.getAttribute('data-pick'));
      if (picked[id]) { delete picked[id]; this.classList.remove('on'); }
      else { picked[id] = 1; this.classList.add('on'); }
    };
  }
  var ngj = $('ngJoin');
  if (ngj) ngj.onclick = function () { closeSheet(); setTimeout(joinByCodeSheet, 240); };
  $('ngGo').onclick = function () {
    var name = ($('ngName').value || '').trim();
    if (name.length < 2) { toast(t('groups.needName')); return; }
    var members = Object.keys(picked).map(Number);
    api('/api/groups', { action: 'create', name: name, members: members }).then(function (r) {
      if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
      closeSheet(); loadGroups(); openGroup(r.d.id);
    });
  };
}

function paintSub(p, other) {
  var s = '';
  if (p && p.typing) s = t('thread.typing');
  else if (p && p.online) s = t('thread.online');
  else if (p && p.last_seen) s = t('thread.lastSeen') + ago(p.last_seen);
  else s = t('thread.lastSeenNever');
  $('thSub').textContent = s;
}
var LAST_THEME = '', LAST_WALL = '';
function paintTheme(theme, wall) {
  LAST_THEME = theme || ''; LAST_WALL = wall || '';
  var t2 = $('s-thread');
  t2.style.setProperty('--chat-pri', THEMES[theme || ''] || THEMES.teal);
  var wbg = WALLS[wall || ''] || WALLS[''];
  if (document.body.classList.contains('dark')) wbg = 'linear-gradient(180deg,rgba(8,11,20,.9) 0%,rgba(10,14,24,.94) 100%),' + wbg;
  $('msgs').style.background = wbg;
}
var FX_DEF = {
  rose: { ar: 'ورد متساقط', en: 'Falling roses', ch: '\u{1F339}', n: 16, size: [16, 28] },
  crown: { ar: 'تاج متساقط', en: 'Falling crowns', ch: '\u{1F451}', n: 12, size: [18, 30] },
  snow: { ar: 'تلج متساقط', en: 'Falling snow', ch: '\u2744\uFE0F', n: 26, size: [12, 26] },
  heart: { ar: 'قلوب متساقطة', en: 'Falling hearts', ch: '\u2764\uFE0F', n: 18, size: [14, 26] },
  star: { ar: 'نجوم متساقطة', en: 'Falling stars', ch: '\u2728', n: 18, size: [14, 26] },
  leaf: { ar: 'أوراق متساقطة', en: 'Falling leaves', ch: '\u{1F343}', n: 16, size: [16, 28] },
  balloon: { ar: 'بالونات طايرة', en: 'Floating balloons', ch: '\u{1F388}', n: 10, size: [22, 34] },
  confetti: { ar: 'قصاصات ملونة', en: 'Confetti', ch: '\u{1F389}', n: 14, size: [16, 26] },
  bubble: { ar: 'فقاعات', en: 'Bubbles', ch: '\u{1FAE7}', n: 16, size: [14, 28] }
};
function fxName(kind) {
  var ar = LANG === 'ar';
  var d = FX_DEF[kind];
  if (d) return ar ? d.ar : d.en;
  return ar ? 'بلا مؤثرات' : 'None';
}
function paintFx(kind) {
  var l = $('fxLayer');
  if (!l) return;
  l.innerHTML = '';
  if (!kind) return;
  var d = FX_DEF[kind];
  if (!d) return;
  var up = kind === 'balloon' || kind === 'bubble';
  for (var i = 0; i < d.n; i++) {
    var sp = document.createElement('span');
    sp.className = 'fxP' + (up ? ' fxUp' : '');
    sp.textContent = d.ch;
    var dur = (up ? 7 : 6) + Math.random() * (up ? 5 : 6);
    sp.style.left = Math.round(Math.random() * 92) + '%';
    sp.style.fontSize = (d.size[0] + Math.round(Math.random() * (d.size[1] - d.size[0]))) + 'px';
    sp.style.animationDuration = dur.toFixed(2) + 's';
    sp.style.animationDelay = (-Math.random() * dur).toFixed(2) + 's';
    sp.style.opacity = (0.6 + Math.random() * 0.4).toFixed(2);
    if (kind === 'snow') sp.style.filter = 'drop-shadow(0 0 4px rgba(255,255,255,.7))';
    l.appendChild(sp);
  }
}
function paintSched(items) {
  var bar = $('schedBar');
  if (!items.length) { bar.className = 'schedbar hidden'; bar.innerHTML = ''; return; }
  var h = '';
  for (var i = 0; i < items.length; i++) {
    h += '<span class="chip">' + IC.clock(12) + ' ' + E(new Date(items[i].send_at).toLocaleString(LANG === 'ar' ? 'ar-EG' : 'en-GB', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })) +
      ' · ' + E((items[i].body || '').slice(0, 22)) + ' <button data-cs="' + items[i].id + '">' + IC.close(12) + '</button></span>';
  }
  bar.className = 'schedbar'; bar.innerHTML = h;
  var bs = bar.querySelectorAll('[data-cs]');
  for (var j = 0; j < bs.length; j++) {
    bs[j].onclick = function () {
      api('/api/schedule', { id: Number(this.getAttribute('data-cs')) }).then(function () { loadThread(true); });
    };
  }
}
function tickSVG(m) {
  if (!m || m.sender_id !== (ME && ME.id)) return '';
  if (m.failed) return '<svg viewBox="0 0 16 16" class="tk fail" width="14" height="14"><circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 4.4v4.4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="8" cy="11.4" r="1" fill="currentColor"/></svg>';
  if (m.pending) return '<svg viewBox="0 0 16 16" class="tk pend" width="13" height="13"><circle cx="8" cy="8" r="6.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="9 5"/><path d="M8 4.6V8l2.4 1.5" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>';
  if (m.queued) return '<svg viewBox="0 0 16 16" class="tk pend" width="12" height="12"><circle cx="8" cy="8" r="6.2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 4.6V8l2.4 1.5" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg><i class="q">هتتبعت</i>';
  var read = !!m.read_at, del = !!m.delivered_at;
  var col = read ? '#0ea5a3' : 'currentColor';
  if (!read && !del) return '<svg viewBox="0 0 16 11" class="tk" width="15" height="11"><path d="M1 6l3 3 5-6" stroke="' + col + '" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  return '<svg viewBox="0 0 20 11" class="tk" width="18" height="11"><path d="M1 6l3 3 5-6" stroke="' + col + '" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 6l3 3 5-6" stroke="' + col + '" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
}
function pollHTML(m) {
  var p = m.poll; if (!p) return '';
  var h = '<div class="poll"><b>' + E(p.question) + '</b>';
  var tot = 0, i;
  for (i = 0; i < p.counts.length; i++) tot += p.counts[i];
  for (i = 0; i < p.options.length; i++) {
    var n = p.counts[i] || 0, pc = tot ? Math.round(n * 100 / tot) : 0;
    var mine = p.mine.indexOf(i) >= 0;
    h += '<button class="popt' + (mine ? ' mine' : '') + '" data-pv="' + p.id + '" data-opt="' + i + '">' +
      '<span class="pfill" style="width:' + pc + '%"></span><span class="ptxt">' + E(p.options[i]) + '</span><span class="pn">' + n + '</span></button>';
  }
  h += '<div class="pfoot">' + tot + ' ' + E(t('poll.votes')) + '</div></div>';
  return h;
}
var MN_RE = /@([A-Za-z0-9_.]{2,24})/g;
function mnWrap(esc) {
  return esc.replace(MN_RE, function (all, u) { return '<b class="mn">@' + u + '</b>'; });
}
function mnHas(text) {
  if (!ME || !ME.username || !text) return false;
  var re = new RegExp('@' + ME.username.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![A-Za-z0-9_.])');
  return re.test(String(text));
}
var RISKY_TLD = { zip: 1, mov: 1, top: 1, xyz: 1, click: 1, rest: 1, country: 1, work: 1, gq: 1, tk: 1, ml: 1, cf: 1, ga: 1, cam: 1, buzz: 1, monster: 1, support: 1, live: 1, fit: 1, icu: 1, cyou: 1 };
var SHORT_HOST = { 'bit.ly': 1, 'tinyurl.com': 1, 't.co': 1, 'goo.gl': 1, 'is.gd': 1, 'cutt.ly': 1, 'rb.gy': 1, 'ow.ly': 1, 'shorturl.at': 1, 'rebrand.ly': 1, 't.ly': 1, 'tiny.cc': 1, 'urlz.fr': 1, 'shorte.st': 1, 'adf.ly': 1, 'bl.ink': 1, 's.id': 1, 'clck.ru': 1 };
function linkRisk(body) {
  var b = String(body || '');
  var m = b.match(/(https?:\/\/[^\s<>"']+)|((?:[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}(?:\/[^\s<>"']*)?)/g);
  if (!m) return '';
  for (var i = 0; i < m.length; i++) {
    var raw = m[i];
    var u = raw.replace(/^https?:\/\//i, '');
    var host = u.split('/')[0].split('?')[0].split('#')[0].toLowerCase();
    if (host.indexOf('@') >= 0) return 'الرابط مخفي ورا شيء آخر';
    if (/^\d{1,3}(\.\d{1,3}){3}(:\d+)?$/.test(host)) return 'الرابط عنوان أرقام لا اسم موقع';
    if (host.indexOf('xn--') >= 0) return 'الرابط مكتوب بحروف غريبة';
    if (SHORT_HOST[host]) return 'رابط مختصر بيخبي المكان الحقيقي';
    var tld = host.split('.').pop();
    if (RISKY_TLD[tld]) return 'نهاية الرابط من النوع المستخدم في النصب';
    if (host.length > 42 || host.split('.').length > 4) return 'الرابط طويل ومش مفهوم';
  }
  return '';
}
function linkWarnHTML(body) {
  var why = linkRisk(body);
  if (!why) return '';
  return '<div class="lwarn" style="margin-top:7px;display:flex;gap:7px;align-items:flex-start;padding:8px 10px;border-radius:12px;background:rgba(220,38,38,.12);border:1px solid rgba(220,38,38,.35)"><span style="font-size:15px;line-height:1">\u26A0\uFE0F</span><span style="font-size:12.5px;line-height:1.5">تنبيه: هذا الرابط غير موثوق (' + why + '). لا تكتب فيه بياناتك أو كلمة السر.</span></div>';
}
var ORDERS = {};
function moneyFmt(n, cur) {
  var v = (Math.round(Number(n || 0) * 100) / 100);
  var s = String(v);
  if (LANG === 'ar') s = arDigits(s);
  return s + ' ' + (cur || 'ج.م');
}
function orderCardInner(o) {
  var ar0 = LANG === 'ar';
  var h = '<div class="ohead">' + (o.kind === 'invoice' ? (ar0 ? 'فاتورة' : 'Invoice') : (ar0 ? 'طلب' : 'Order')) + ' <i>#' + E(arDigits(String(o.id))) + '</i></div>';
  var items = o.items || [];
  for (var i = 0; i < items.length; i++) {
    var it = items[i];
    h += '<div class="oline"><span class="on1">' + E(it.name) + '</span><span class="oq">×' + E(arDigits(String(it.qty))) + '</span><span class="op">' + E(moneyFmt(it.price * it.qty, o.cur)) + '</span></div>';
  }
  if (o.note) h += '<div class="onote">' + E(o.note) + '</div>';
  h += '<div class="otot"><span>' + E(ar0 ? 'الإجمالي' : 'Total') + '</span><b>' + E(moneyFmt(o.total, o.cur)) + '</b></div>';
  var paid = o.status === 'paid';
  h += '<div class="ofoot">' + (paid ? '<i class="opaid">✓ ' + E(ar0 ? 'تم الدفع' : 'Paid') + '</i>' : '') +
    '<button class="obtn" data-oinv="' + o.id + '">' + E(ar0 ? 'الفاتورة' : 'Invoice') + '</button>' +
    (paid ? '' : '<button class="obtn on" data-opaid="' + o.id + '">' + E(ar0 ? 'تم الدفع' : 'Mark paid') + '</button>') +
    '</div>';
  return h;
}
function orderHTML(m) {
  var o = ORDERS[m.id];
  return '<div class="ocard" data-ord="' + m.id + '">' + (o ? orderCardInner(o) : '<div class="oload">' + E(LANG === 'ar' ? 'بيتحمّل…' : 'Loading…') + '</div>') + '</div>';
}
function loadOrders(chatId) {
  if (!chatId) return;
  api('/api/order?chat=' + chatId).then(function (r) {
    if (!r.ok) return;
    ORDERS = {};
    var list = (r.d && r.d.orders) || [];
    for (var i = 0; i < list.length; i++) ORDERS[list[i].msg_id] = list[i];
    var els = document.querySelectorAll('[data-ord]');
    for (var j = 0; j < els.length; j++) {
      var o = ORDERS[els[j].getAttribute('data-ord')];
      if (o) els[j].innerHTML = orderCardInner(o);
    }
  });
}
function orderSheet() {
  var ar0 = LANG === 'ar';
  var h = sheetHead(ar0 ? 'طلب أو فاتورة' : 'Order or invoice');
  h += '<div class="sbody">' +
    '<div class="orow"><input id="oName" placeholder="' + E(ar0 ? 'اسم الصنف' : 'Item') + '"><input id="oPrice" type="number" inputmode="decimal" placeholder="' + E(ar0 ? 'السعر' : 'Price') + '"><input id="oQty" type="number" inputmode="numeric" placeholder="1" value="1"></div>' +
    '<button class="btn ghost" id="oAdd">' + E(ar0 ? '+ ضيف صنف' : '+ Add item') + '</button>' +
    '<div id="oList" class="olist"></div>' +
    '<input id="oNote" placeholder="' + E(ar0 ? 'ملاحظة (اختياري)' : 'Note (optional)') + '">' +
    '<div class="otot2"><span>' + E(ar0 ? 'الإجمالي' : 'Total') + '</span><b id="oTot">٠ ج.م</b></div>' +
    '<button class="btn" id="oSend">' + E(ar0 ? 'ابعت الطلب' : 'Send order') + '</button></div>';
  openSheet(h); bindSheetClose();
  var items = [];
  var paint = function () {
    var box = $('oList'), tot = 0, s = '';
    for (var i = 0; i < items.length; i++) {
      tot += items[i].price * items[i].qty;
      s += '<div class="oline"><span class="on1">' + E(items[i].name) + '</span><span class="oq">×' + E(arDigits(String(items[i].qty))) + '</span><span class="op">' + E(moneyFmt(items[i].price * items[i].qty, 'ج.م')) + '</span><button class="odel" data-di="' + i + '">✕</button></div>';
    }
    box.innerHTML = s || '<div class="hint">' + E(ar0 ? 'لا توجد أصناف بعد' : 'No items yet') + '</div>';
    $('oTot').textContent = moneyFmt(tot, 'ج.م');
    var ds = box.querySelectorAll('[data-di]');
    for (var j = 0; j < ds.length; j++) ds[j].onclick = function () { items.splice(Number(this.getAttribute('data-di')), 1); paint(); };
  };
  paint();
  $('oAdd').onclick = function () {
    var nm = ($('oName').value || '').trim();
    var pr = Number($('oPrice').value || 0);
    var qy = Math.floor(Number($('oQty').value || 1));
    if (!nm) { toast(ar0 ? 'اكتب اسم الصنف' : 'Enter an item name'); return; }
    if (!(pr > 0)) { toast(ar0 ? 'اكتب سعر صح' : 'Enter a valid price'); return; }
    if (!(qy > 0)) qy = 1;
    items.push({ name: nm.slice(0, 60), price: Math.round(pr * 100) / 100, qty: Math.min(99, qy) });
    $('oName').value = ''; $('oPrice').value = ''; $('oQty').value = '1';
    paint();
  };
  $('oSend').onclick = function () {
    if (!items.length) { toast(ar0 ? 'ضيف صنف واحد على الأقل' : 'Add at least one item'); return; }
    if (!CUR || !CUR.id) return;
    api('/api/order', { chat_id: CUR.id, kind: 'order', items: items, note: ($('oNote').value || '').trim() }).then(function (r) {
      if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
      closeSheet(); toast(ar0 ? 'اتبعت الطلب' : 'Order sent');
      loadThread(true);
    });
  };
}
function invHTML(o) {
  var ar0 = LANG === 'ar';
  var d = new Date(o.created_at);
  var ds = pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear();
  if (ar0) ds = arDigits(ds);
  var h = '<div class="inv" id="invPrint">' +
    '<div class="ivh">' + (o.kind === 'invoice' ? (ar0 ? 'فاتورة' : 'Invoice') : (ar0 ? 'طلب' : 'Order')) + ' <span>#' + E(arDigits(String(o.id))) + '</span></div>' +
    '<div class="ivd">' + E(ds) + '</div>' +
    '<div class="ivt"><span>' + E(ar0 ? 'الصنف' : 'Item') + '</span><span>' + E(ar0 ? 'الكمية' : 'Qty') + '</span><span>' + E(ar0 ? 'السعر' : 'Amount') + '</span></div>';
  var items = o.items || [];
  for (var i = 0; i < items.length; i++) {
    var it = items[i];
    h += '<div class="ivr"><span>' + E(it.name) + '</span><span>' + E(arDigits(String(it.qty))) + '</span><span>' + E(moneyFmt(it.price * it.qty, o.cur)) + '</span></div>';
  }
  if (o.note) h += '<div class="ivn">' + E(o.note) + '</div>';
  h += '<div class="ivtot"><span>' + E(ar0 ? 'الإجمالي' : 'Total') + '</span><b>' + E(moneyFmt(o.total, o.cur)) + '</b></div>';
  h += '<div class="ivst">' + E(o.status === 'paid' ? (ar0 ? 'مدفوع' : 'Paid') : (ar0 ? 'غير مدفوع' : 'Unpaid')) + '</div>';
  h += '</div>';
  return h;
}
function openInvoice(orderId) {
  var ar0 = LANG === 'ar';
  var o = null, k;
  for (k in ORDERS) if (ORDERS[k] && String(ORDERS[k].id) === String(orderId)) o = ORDERS[k];
  if (!o) { toast(ar0 ? 'الفاتورة غير موجودة' : 'Invoice not found'); return; }
  var h = sheetHead(ar0 ? 'الفاتورة' : 'Invoice');
  h += '<div class="sbody">' + invHTML(o) +
    '<button class="btn" id="ivPrintBtn">' + E(ar0 ? 'طباعة / حفظ PDF' : 'Print / Save PDF') + '</button>' +
    '<button class="btn ghost" id="ivPaidBtn">' + E(o.status === 'paid' ? (ar0 ? 'إرجاع لغير مدفوع' : 'Mark unpaid') : (ar0 ? 'تم الدفع' : 'Mark paid')) + '</button>' +
    '</div>';
  openSheet(h); bindSheetClose();
  $('ivPrintBtn').onclick = function () {
    document.body.classList.add('printing-invoice');
    setTimeout(function () { window.print(); document.body.classList.remove('printing-invoice'); }, 120);
  };
  $('ivPaidBtn').onclick = function () {
    var want = o.status === 'paid' ? 'new' : 'paid';
    api('/api/order', { action: 'status', id: o.id, status: want }).then(function (r) {
      if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
      closeSheet();
      toast(want === 'paid' ? (ar0 ? 'اتعلم كمدفوع' : 'Marked paid') : (ar0 ? 'رجع لغير مدفوع' : 'Marked unpaid'));
      loadOrders(CUR && CUR.id);
    });
  };
}
document.addEventListener('click', function (e) {
  var mm = document.getElementById('rPlusMenu');
  if (mm && !mm.hidden) { var pp = document.getElementById('reelPlus'); if (!(pp && pp.contains(e.target)) && !mm.contains(e.target)) mm.hidden = true; }
  var tgt = e.target;
  while (tgt && tgt !== document.body && !(tgt.getAttribute && (tgt.getAttribute('data-oinv') || tgt.getAttribute('data-opaid')))) tgt = tgt.parentNode;
  if (!tgt || tgt === document.body || !tgt.getAttribute) return;
  var iv = tgt.getAttribute('data-oinv'), pd = tgt.getAttribute('data-opaid');
  if (!iv && !pd) return;
  e.preventDefault(); e.stopPropagation();
  if (iv) { openInvoice(iv); return; }
  api('/api/order', { action: 'status', id: Number(pd), status: 'paid' }).then(function (r) {
    if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
    toast(LANG === 'ar' ? 'اتعلم كمدفوع' : 'Marked paid');
    loadOrders(CUR && CUR.id);
  });
}, true);
function msgHTML(m) {
  var mine = m.sender_id === (ME && ME.id);
  var cls = 'bub ' + (mine ? 'me' : 'them');
  if (m.pending) cls += ' pend';
  if (m.queued) cls += ' queued';
  if (m.failed) cls += ' failed';
  /* الميديا لوحدها من غير نص: الصورة/الألبوم هما الفقاعة، مفيش خلفية ولا هامش حواليهم */
  var mediaOnly = !!(m.body && !m.poll_id && m.media_kind !== 'album' && m.media_kind !== 'order');
  if ((m.media_kind === 'photo' || m.media_kind === 'album' || m.media_kind === 'video') && !mediaOnly && !m.reply && !m.tr) cls += ' mediaonly';
  var mnMe = !mine && CUR && CUR.type === 'group' && mnHas(m.body) && m.media_kind !== 'sticker';
  if (mnMe) cls += ' men';
  if (m.deleted_for_all) {
    return '<div class="' + cls + ' tomb" data-mid="' + m.id + '"><i>' + E(mine ? t('thread.deletedByYou') : t('thread.deletedByOther')) + '</i><span class="mt">' + E(tClock(m.created_at)) + '</span></div>';
  }
  if (m.media_kind === 'sticker' && String(m.body || '').indexOf('p:') === 0) {
    return '<div class="bub sticker ' + (mine ? 'me' : 'them') + '" data-mid="' + m.id + '">' +
      '<img class="stkimg" src="/api/photo?id=' + E(String(m.body).slice(2)) + '" alt="sticker">' +
      '<span class="mt">' + E(tClock(m.created_at)) + ' ' + tickSVG(m) + '</span></div>';
  }
  if (m.media_kind === 'sticker') {
    var stk = stickerById(m.body);
    if (!stk) {
      return '<div class="bub sticker ' + (mine ? 'me' : 'them') + ' stkmissing" data-mid="' + m.id + '">' +
        '<span class="txt">Sticker unavailable</span>' +
        '<span class="mt">' + E(tClock(m.created_at)) + ' ' + tickSVG(m) + '</span></div>';
    }
    var src = stk.src;
    return '<div class="bub sticker ' + (mine ? 'me' : 'them') + '" data-mid="' + m.id + '">' +
      '<img class="stkimg" src="' + src + '" alt="sticker" data-stkimg="' + E(m.body) + '">' +
      '<span class="mt">' + E(tClock(m.created_at)) + ' ' + tickSVG(m) + '</span></div>';
  }
  if (/^tamin:/.test(String(m.body || ''))) {
    var tk = String(m.body).slice(6);
    var tlbl = tk === 'arrived' ? 'وصلت بالسلامة' : (tk === 'onway' ? 'أنا في الطريق' : 'الحمد لله، وصلت');
    var tsub = tk === 'ok' ? 'رد الاطمئنان' : 'رسالة اطمئنان';
    return '<div class="' + cls + ' taminbub" data-mid="' + m.id + '">' +
      '<div class="taminbox" style="display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:16px;background:rgba(13,148,136,.12)">' +
      '<span style="font-size:22px">' + (tk === 'ok' ? '\u{1F49A}' : '\uD83D\uDEE1\uFE0F') + '</span>' +
      '<span style="display:flex;flex-direction:column"><b>' + E(tlbl) + '</b><small style="opacity:.7">' + E(tsub) + '</small></span></div>' +
      ((!mine && tk !== 'ok') ? '<button class="taminok" data-taminok="' + m.id + '" style="margin-top:8px;width:100%;padding:9px;border-radius:12px;border:0;background:var(--grad);color:#fff;font-weight:700">اطمئن عليه</button>' : '') +
      '<span class="mt">' + E(tClock(m.created_at)) + ' ' + tickSVG(m) + '</span></div>';
  }
  if (/^appt(ok|no):/.test(String(m.body || ''))) {
    try { var _aid = String(m.body).slice(7); setTimeout(function () { try { apptSync(_aid); } catch (e) {} }, 30); } catch (e) {}
    return '<div class="bub apptsys" data-mid="' + m.id + '" style="display:none"></div>';
  }
  if (/^appt:/.test(String(m.body || ''))) {
    var ah = apptHTML(m, mine);
    if (ah) return ah;
  }
  if (m.media_kind === 'loc') {
    var ll = String(m.body || '').replace('loc:', '').split(',');
    var la = Number(ll[0]), lo = Number(ll[1]);
    var mapLink = 'https://www.google.com/maps?q=' + la + ',' + lo;
    return '<div class="' + cls + ' locbub" data-mid="' + m.id + '">' +
      '<a class="locbox" href="' + mapLink + '" target="_blank" rel="noopener">' +
      '<span class="locpin">' + F('<path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/>',26) + '</span>' +
      '<span class="loctx"><b>' + E(LANG === 'ar' ? 'الموقع' : 'Location') + '</b>' +
      '<small>' + E(LANG === 'ar' ? 'موقع تقريبي' : 'Approximate location') + '</small>' +
      '<small>' + E(LANG === 'ar' ? 'اضغط للفتح في الخرائط' : 'Tap to open in maps') + '</small></span></a>' +
      '<span class="mt">' + E(tClock(m.created_at)) + ' ' + tickSVG(m) + '</span></div>';
  }
  if (/^live:\d+$/.test(String(m.body || ''))) return liveBubHTML(m, mine, cls);
  var h = '<div class="' + cls + '" data-mid="' + m.id + '">';
  if (!mine && CUR && CUR.type === 'group' && m.name) h += '<span class="who">' + E(m.name) + '</span>';
  if (m.reply) h += '<div class="quote" data-jump="' + m.reply.id + '"><b>' + E(m.reply.mine ? t('menu.you') : (m.reply.name || '')) + '</b><span>' + E(replyPreview(m.reply)) + '</span></div>';
  if (m.media_kind === 'photo' && m.media_id) {
    if (DATA_SAVER) h += '<span class="mphoto lazypic" data-img="' + photoURL(m.media_id) + '">' + E(LANG === 'ar' ? 'اضغط للتحميل' : 'Tap to load') + '</span>';
    else h += '<img class="mphoto" src="' + photoURL(m.media_id) + '" alt="" loading="lazy" decoding="async" data-img="' + photoURL(m.media_id) + '">';
  }
  if (m.media_kind === 'video' && m.media_id) {
    var vsrc = photoURL(m.media_id);
    h += '<div class="mvideo" data-vid="' + m.id + '"><video class="mvt" src="' + vsrc + '" playsinline preload="metadata" data-vsrc="' + vsrc + '"></video>' +
      '<button class="vplay" aria-label="' + E(LANG === 'ar' ? 'تشغيل' : 'Play') + '">' + PLAY_SVG + '</button></div>';
  }
  if (m.media_kind === 'album') {
    var aids = [];
    try { aids = JSON.parse(m.body || '[]') || []; } catch (e) { aids = []; }
    if (aids.length) h += albumHTML(aids);
  }
  if (m.media_kind === 'file' && m.media_id) {
    var fname = m.media_name || 'ملف';
    var ext = (fname.split('.').pop() || '').toUpperCase().slice(0, 4);
    var fsz = sizeLabel(m.media_bytes);
    var fcls = ext === 'PDF' ? ' doc-pdf' : (ext === 'DOC' || ext === 'DOCX' ? ' doc-doc' : '');
    h += '<a class="filecard' + fcls + '" href="/api/photo?id=' + m.media_id + '&n=' + encodeURIComponent(fname) + '" download>' +
      '<span class="fic">' + E(ext || 'ملف') + '</span>' +
      '<span class="fmeta"><b>' + E(fname) + '</b><i>' + E(t('menu.document') + (fsz ? ' · ' + fsz : '')) + '</i></span>' +
      '<span class="fdl">' + F('<path d="M12 3v12m0 0 4.5-4.5M12 15 7.5 10.5M5 20h14"/>', 18) + '</span></a>';
  }
  if (m.media_kind === 'voice' && m.media_id) {
    h += '<div class="voice" data-audio="' + photoURL(m.media_id) + '" data-dur="' + (m.duration || 0) + '"><button class="pbtn" aria-label="' + E(LANG === 'ar' ? 'تشغيل' : 'Play') + '">' + PLAY_SVG + '</button><span class="wave"><i class="wfill"></i></span><small class="vt">' + durLabel(m.duration) + '</small><button class="sbtn" aria-label="سرعة التشغيل">' + vRateLabel() + '</button></div>';
  }
  if (m.media_kind === 'voice' && m.media_id) {
    var myVoice = m.sender_id === (ME && ME.id);
    if (m.vtr && VTR_OPEN[m.id]) h += '<div class="vtrBox"><i>' + E(LANG === 'ar' ? 'نص الرسالة الصوتية' : 'Voice text') + '</i><span dir="auto">' + E(m.vtr) + '</span></div>';
    else if (m.vtr) h += '<button type="button" class="vtrBtn" data-vtr="' + m.id + '">' + E(LANG === 'ar' ? 'عرض النص' : 'Show text') + '</button>';
    else if (myVoice) h += '<button type="button" class="vtrBtn" data-vtr="' + m.id + '">' + E(LANG === 'ar' ? 'تحويل لنص' : 'Convert to text') + '</button>' +
      '<i class="vtrNote">' + E(LANG === 'ar' ? 'يُرسل الصوت إلينا لتحويله إلى نص.' : 'The audio is sent to us to be converted to text.') + '</i>';
  }
  if (m.body && !m.poll_id && m.media_kind !== 'album' && m.media_kind !== 'order') h += '<span class="txt">' + (CUR && CUR.type === 'group' ? mnWrap(E(m.body)) : E(m.body)) + '</span>';
  if (m.body && !m.poll_id && (!m.media_kind || m.media_kind === 'file')) h += linkWarnHTML(m.body);
  if (mnMe) h += '<i class="mntag">' + E(LANG === 'ar' ? 'أُشير إليك' : 'Mentioned you') + '</i>';
  if (m.tr) h += '<div class="mtr"><i>' + E(LANG === 'ar' ? 'مترجم' : 'Translated') + '</i><span dir="auto">' + E(m.tr) + '</span></div>';
  if (m.auto) h += '<i class="autotag">' + E(LANG === 'ar' ? 'رد تلقائي' : 'Auto-reply') + '</i>';
  if (m.media_kind === 'order') h += orderHTML(m);
  if (m.poll_id) h += pollHTML(m);
  h += '<span class="mt">' + E(tClock(m.created_at)) + (m.edited_at ? ' · ' + E(LANG === 'ar' ? 'تم التعديل' : 'edited') : '') + (m.expires_at ? ' ' + IC.clock(10) : '') + ' ' + tickSVG(m) + '</span>';
  h += '</div>';
  var rh = '';
  if (m.reactions && m.reactions.length) {
    rh = '<div class="reacts">';
    for (var ri = 0; ri < m.reactions.length; ri++) {
      var rr = m.reactions[ri];
      rh += '<button class="react' + (rr.mine ? ' on' : '') + '" data-rm="' + m.id + '" data-emo="' + E(rr.emoji) + '">' + E(rr.emoji) + (rr.n > 1 ? '<i>' + rr.n + '</i>' : '') + '</button>';
    }
    rh += '</div>';
  }
  if (!mine && m.body && !m.media_kind && !/^(appt|apptok|apptno|tamin|loc):/.test(String(m.body))) {
    var _ap = null;
    try { _ap = parseAppt(m.body); } catch (e) { _ap = null; }
    if (_ap) h += '<button class="apptmake" data-mkappt="' + m.id + '">' + (LANG === 'ar' ? 'تحب أحطهالك موعد؟' : 'Add as a reminder?') + '</button>';
  }
  if (!rh) return h;
  return '<div class="mwrap ' + (mine ? 'me' : 'them') + '">' + h + rh + '</div>';
}
var PLAY_SVG = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M7 4.4v15.2c0 .8.9 1.3 1.6.9l11-7.6c.6-.4.6-1.4 0-1.8L8.6 3.5c-.7-.4-1.6.1-1.6.9Z"/></svg>';
var PAUSE_SVG = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><rect x="6.4" y="5" width="4.2" height="14" rx="1.5"/><rect x="13.4" y="5" width="4.2" height="14" rx="1.5"/></svg>';
var VOICE = { url: '', rate: 1 };
function vRateLabel() { return (VOICE.rate === 1 ? '1' : (VOICE.rate === 1.5 ? '1٫5' : '2')) + '×'; }
function vSyncRate() {
  var all = document.querySelectorAll('.voice .sbtn');
  for (var i = 0; i < all.length; i++) all[i].textContent = vRateLabel();
}
function vNodes(url) {
  var all = document.querySelectorAll('[data-audio]'), out = [];
  for (var i = 0; i < all.length; i++) if (all[i].getAttribute('data-audio') === url) out.push(all[i]);
  return out;
}
function vIcon(node, playing) {
  var b = node.querySelector('.pbtn');
  if (!b) return;
  b.innerHTML = playing ? PAUSE_SVG : PLAY_SVG;
  b.setAttribute('aria-label', playing ? (LANG === 'ar' ? 'إيقاف مؤقت' : 'Pause') : (LANG === 'ar' ? 'تشغيل' : 'Play'));
}
function vDurOf(node) {
  if (AUDIO && isFinite(AUDIO.duration) && AUDIO.duration > 0) return AUDIO.duration;
  return Number((node && node.getAttribute('data-dur')) || 0);
}
function vPaint(url, playing, frac, label) {
  var ns = vNodes(url);
  for (var i = 0; i < ns.length; i++) {
    var n = ns[i];
    if (playing) n.classList.add('playing'); else n.classList.remove('playing');
    vIcon(n, playing);
    var f = n.querySelector('.wfill');
    if (f && frac !== null) f.style.width = (frac * 100).toFixed(1) + '%';
    var t = n.querySelector('.vt');
    if (t && label !== null) t.textContent = label;
  }
}
function vReset(url) {
  var ns = vNodes(url);
  for (var i = 0; i < ns.length; i++) {
    var n = ns[i];
    n.classList.remove('playing');
    vIcon(n, false);
    var f = n.querySelector('.wfill'); if (f) f.style.width = '0%';
    var t = n.querySelector('.vt'); if (t) t.textContent = durLabel(n.getAttribute('data-dur'));
  }
}
function vTickNow() {
  var url = VOICE.url;
  if (!url || !AUDIO) return;
  var ns = vNodes(url);
  var d = vDurOf(ns[0]);
  if (!d) return;
  var frac = Math.min(1, Math.max(0, AUDIO.currentTime / d));
  vPaint(url, !AUDIO.paused, frac, durLabel(Math.max(0, d - AUDIO.currentTime)));
}
function vStart(url) {
  if (VOICE.url && VOICE.url !== url) vReset(VOICE.url);
  if (AUDIO) { try { AUDIO.pause(); } catch (e) {} }
  AUDIO = new Audio(url);
  try { AUDIO.playbackRate = VOICE.rate; } catch (e) {}
  VOICE.url = url;
  AUDIO.addEventListener('timeupdate', function () { if (VOICE.url === url) vTickNow(); });
  AUDIO.addEventListener('loadedmetadata', function () { if (VOICE.url === url) vTickNow(); });
  AUDIO.addEventListener('ended', function () {
    if (VOICE.url !== url) return;
    vReset(url);
    VOICE.url = '';
  });
  vPaint(url, true, 0, durLabel(vDurOf(vNodes(url)[0])));
  var pr = AUDIO.play();
  if (pr && pr.catch) pr.catch(function () { vReset(url); });
}
var VPLAY = null;
function initVideoEl(node, v) {
  if (v.__kcv) return;
  v.__kcv = 1;
  var pb = node.querySelector('.vplay');
  var mid = node.getAttribute('data-vid');
  var key = 'kc_vpos_' + mid;
  var saved = 0;
  try { saved = Number(localStorage.getItem(key) || 0) || 0; } catch (e) { saved = 0; }
  v.addEventListener('loadedmetadata', function () {
    if (saved > 1 && isFinite(v.duration) && saved < v.duration - 1) {
      try { v.currentTime = saved; } catch (e) {}
      node.classList.add('resumed');
    }
    if (VPLAY && String(VPLAY.id) === String(mid) && VPLAY.playing) {
      var p0 = v.play(); if (p0 && p0.catch) p0.catch(function () {});
    }
  });
  var lastSave = 0;
  var save = function (clear) {
    try {
      if (clear || v.ended) localStorage.removeItem(key);
      else if (v.currentTime > 1) localStorage.setItem(key, String(Math.floor(v.currentTime)));
    } catch (e) {}
  };
  v.__kcsave = save;
  v.addEventListener('play', function () {
    node.classList.add('playing');
    if (pb) pb.style.display = 'none';
    VPLAY = { id: mid, playing: true, t: v.currentTime };
  });
  v.addEventListener('pause', function () {
    node.classList.remove('playing');
    if (pb) pb.style.display = '';
    save();
    if (VPLAY && String(VPLAY.id) === String(mid)) VPLAY.playing = false;
  });
  v.addEventListener('timeupdate', function () {
    var t = Date.now();
    if (t - lastSave > 2000) { lastSave = t; save(); }
    if (VPLAY && String(VPLAY.id) === String(mid)) VPLAY.t = v.currentTime;
  });
  v.addEventListener('ended', function () {
    node.classList.remove('playing');
    if (pb) pb.style.display = '';
    save(true);
    if (VPLAY && String(VPLAY.id) === String(mid)) VPLAY.playing = false;
  });
}
function bindVideo(node) {
  var v = node.querySelector('video');
  if (v) initVideoEl(node, v);
}
document.addEventListener('click', function (e) {
  var t = e.target;
  if (!t || !t.closest) return;
  var mv = t.closest('.mvideo');
  if (!mv) return;
  var v = mv.querySelector('video');
  if (!v) return;
  e.preventDefault();
  e.stopPropagation();
  initVideoEl(mv, v);
  if (v.paused) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  else v.pause();
}, true);
function bindVoice(node) {
  if (node.getAttribute('data-bound')) return;
  node.setAttribute('data-bound', '1');
  var url = node.getAttribute('data-audio');
  var pb = node.querySelector('.pbtn');
  if (pb) pb.onclick = function (ev) {
    ev.stopPropagation();
    if (VOICE.url === url && AUDIO) {
      if (AUDIO.paused) {
        var pr = AUDIO.play();
        if (pr && pr.catch) pr.catch(function () {});
        vPaint(url, true, null, null);
        vTickNow();
      } else {
        AUDIO.pause();
        vPaint(url, false, null, null);
      }
      return;
    }
    vStart(url);
  };
  var sb = node.querySelector('.sbtn');
  if (sb) sb.onclick = function (ev) {
    ev.stopPropagation();
    VOICE.rate = VOICE.rate === 1 ? 1.5 : (VOICE.rate === 1.5 ? 2 : 1);
    if (AUDIO) { try { AUDIO.playbackRate = VOICE.rate; } catch (e) {} }
    vSyncRate();
    toast('سرعة التشغيل ' + vRateLabel());
  };
  var wv = node.querySelector('.wave');
  if (wv) wv.onclick = function (ev) {
    ev.stopPropagation();
    var r = wv.getBoundingClientRect();
    var rtl = document.documentElement.dir === 'rtl';
    var x = rtl ? (r.right - ev.clientX) : (ev.clientX - r.left);
    var p = Math.min(0.999, Math.max(0, x / r.width));
    var seek = function () {
      if (!AUDIO) return;
      var d = vDurOf(node);
      if (!d) return;
      try { AUDIO.currentTime = p * d; } catch (e) {}
      vTickNow();
    };
    if (VOICE.url !== url || !AUDIO) vStart(url);
    if (AUDIO && AUDIO.readyState >= 1) seek();
    else if (AUDIO) AUDIO.addEventListener('loadedmetadata', seek, { once: true });
  };
  if (VOICE.url === url && AUDIO && !AUDIO.paused) { node.classList.add('playing'); vIcon(node, true); vTickNow(); }
}
function markUnreadDiv(n) {
  var box = $('msgs'); if (!box) return false;
  var bubs = [].slice.call(box.querySelectorAll('.bub.them'));
  if (!bubs.length || bubs.length < n) return false;
  var target = bubs[bubs.length - n];
  if (!target || !target.parentNode) return false;
  var dv = document.createElement('div');
  dv.className = 'unreadDiv';
  dv.innerHTML = '<span>رسائل غير مقروءة</span>';
  target.parentNode.insertBefore(dv, target);
  var go = function () {
    try {
      var dt = dv.getBoundingClientRect().top - box.getBoundingClientRect().top;
      box.scrollTop = Math.max(0, box.scrollTop + dt - 12);
    } catch (e) {}
  };
  setTimeout(go, 90);
  setTimeout(go, 350);
  setTimeout(go, 800);
  return true;
}
function paintToBottom() {
  var b = $('toBottom'); if (!b) return;
  var box = $('msgs'); if (!box) return;
  var far = (box.scrollHeight - box.scrollTop - box.clientHeight) > 320;
  if (!far) TOBOT_N = 0;
  b.className = 'toBottom' + (far ? ' show' : '');
  var n = $('toBottomN');
  if (n) {
    n.textContent = TOBOT_N > 99 ? '99+' : String(TOBOT_N);
    n.style.display = TOBOT_N ? 'inline-block' : 'none';
  }
}
function bindToBottom() {
  var b = $('toBottom');
  if (b && !b.getAttribute('data-b')) {
    b.setAttribute('data-b', '1');
    b.onclick = function () { TOBOT_N = 0; scrollMsgsBottom(true); paintToBottom(); };
  }
  var box = $('msgs');
  if (box && !box.getAttribute('data-sb')) {
    box.setAttribute('data-sb', '1');
    box.addEventListener('scroll', function () { paintToBottom(); });
  }
}
function scrollMsgsBottom(force) {
  var m = $('msgs');
  var go = function () {
    if (!force && (m.scrollHeight - m.scrollTop - m.clientHeight) > 120) return;
    m.scrollTop = m.scrollHeight;
    TOBOT_N = 0;
    paintToBottom();
  };
  requestAnimationFrame(go);
  setTimeout(go, 60);
  setTimeout(go, 220);
  setTimeout(go, 520);
}
function appendMsgs(list, ticks, receipts) {
  if (!list.length && !ticks) return;
  setTimeout(function () { pmark('thread'); }, 0);
  var box = $('msgs');
  var emptyEl = box.querySelector('.empty');
  if (emptyEl) box.innerHTML = '';
  var tickMap = {};
  if (ticks) for (var i = 0; i < ticks.length; i++) tickMap[ticks[i].id] = ticks[i];
  var h = '', lastDay = '', prev = box.getAttribute('data-lastday') || '', newN = 0;
  for (var j = 0; j < list.length; j++) {
    var m = list[j];
    var dupEl = box.querySelector('.bub[data-mid="' + m.id + '"]');
    if (dupEl) {
      MSG_MAP[m.id] = m;
      var dupWrap = dupEl.parentNode && dupEl.parentNode.classList && dupEl.parentNode.classList.contains('mwrap') ? dupEl.parentNode : dupEl;
      var dupTmp = document.createElement('div');
      dupTmp.innerHTML = msgHTML(m);
      var dupNode = dupTmp.firstChild;
      if (dupNode && dupWrap.parentNode) dupWrap.parentNode.replaceChild(dupNode, dupWrap);
      continue;
    }
    if (tickMap[m.id]) { m.delivered_at = tickMap[m.id].delivered_at; m.read_at = tickMap[m.id].read_at; }
    MSG_MAP[m.id] = m;
    var dl = dayLabel(m.created_at);
    if (dl !== prev && dl !== lastDay) { h += '<div class="daysep"><span>' + E(dl) + '</span></div>'; lastDay = dl; }
    h += msgHTML(m);
    newN++;
  }
  if (h) {
    var far = (box.scrollHeight - box.scrollTop - box.clientHeight) > 320;
    box.insertAdjacentHTML('beforeend', h);
    box.setAttribute('data-lastday', lastDay || prev);
    if (far && newN) { TOBOT_N += newN; paintToBottom(); }
    else box.scrollTop = box.scrollHeight;
    bindMsgs();
  }
  if (ticks && ticks.length) {
    for (var k = 0; k < ticks.length; k++) {
      var el = box.querySelector('[data-mid="' + ticks[k].id + '"]');
      var m2 = MSG_MAP[ticks[k].id];
      if (el && m2) {
        m2.delivered_at = ticks[k].delivered_at; m2.read_at = ticks[k].read_at;
        var mt = el.querySelector('.mt');
        if (mt) mt.innerHTML = E(tClock(m2.created_at)) + (m2.edited_at ? ' · ' + E(LANG === 'ar' ? 'تم التعديل' : 'edited') : '') + (m2.expires_at ? ' ' + IC.clock(10) : '') + ' ' + tickSVG(m2);
      }
    }
  }
}
function bindMsgsScroll() {
  var m = $('msgs');
  if (!m || m.__sc) return;
  m.__sc = 1;
  m.addEventListener('scroll', function () { if (m.scrollTop < 90) loadOlder(); }, { passive: true });
}
function bindMsgs() {
  bindMsgsScroll();
  var box = $('msgs');
  var rs = box.querySelectorAll('[data-rm]');
  for (var ri = 0; ri < rs.length; ri++) {
    rs[ri].onclick = function (ev) {
      ev.stopPropagation();
      var mid = Number(this.getAttribute('data-rm')), em = this.getAttribute('data-emo');
      var mm = MSG_MAP[mid];
      api('/api/msg-act', { action: 'react', id: mid, scope: CUR && CUR.type === 'group' ? 'group' : 'chat', emoji: em }).then(function (r) {
        if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
        if (mm) mm.reactions = r.d.reactions || [];
        repaintMsgs();
      });
    };
  }
  var qs = box.querySelectorAll('[data-jump]');
  for (var qi = 0; qi < qs.length; qi++) {
    qs[qi].onclick = function (ev) { ev.stopPropagation(); jumpTo(Number(this.getAttribute('data-jump'))); };
  }
  var imgs = box.querySelectorAll('[data-img]');
  for (var i = 0; i < imgs.length; i++) imgs[i].onclick = function () { window.open(this.getAttribute('data-img'), '_blank'); };
  var vs = box.querySelectorAll('[data-audio]');
  for (var j = 0; j < vs.length; j++) bindVoice(vs[j]);
  var vv = box.querySelectorAll('[data-vid]');
  for (var jv = 0; jv < vv.length; jv++) bindVideo(vv[jv]);
  var ps = box.querySelectorAll('[data-pv]');
  for (var k = 0; k < ps.length; k++) {
    ps[k].onclick = function () {
      var pid = Number(this.getAttribute('data-pv')), opt = Number(this.getAttribute('data-opt'));
      api('/api/poll', { poll_id: pid, opt: opt }, unlockedTok()).then(function (r) {
        if (r.ok && r.d.poll) {
          for (var id in MSG_MAP) {
            var mm = MSG_MAP[id];
            if (mm.poll_id !== pid) continue;
            var old = mm.poll || {};
            mm.poll = {
              id: pid,
              question: old.question || '',
              options: (r.d.poll.options && r.d.poll.options.length) ? r.d.poll.options : (old.options || []),
              counts: r.d.poll.counts,
              mine: r.d.poll.mine
            };
          }
          repaintMsgs();
        }
      });
    };
  }
  var stks = box.querySelectorAll('[data-stkimg]');
  for (var s2 = 0; s2 < stks.length; s2++) {
    stks[s2].onclick = function () {
      var src = this.getAttribute('src').split('?')[0];
      this.setAttribute('src', src + '?r=' + Date.now());
      playStickerSfx(this.getAttribute('data-stkimg'));
    };
  }
  var bubs = box.querySelectorAll('.bub');
  for (var b = 0; b < bubs.length; b++) {
    var el = bubs[b];
    el.oncontextmenu = function (ev) { ev.preventDefault(); msgMenu(Number(this.getAttribute('data-mid'))); };
    el.addEventListener('click', function (ev) {
      var mm = MSG_MAP[Number(this.getAttribute('data-mid'))];
      if (mm && (mm.failed || mm.queued)) { ev.preventDefault(); ev.stopPropagation(); pendRetry(mm); }
    });
    var tmr = null;
    el.addEventListener('pointerdown', function () {
      var self = this; tmr = setTimeout(function () { msgMenu(Number(self.getAttribute('data-mid'))); }, 520);
    });
    el.addEventListener('pointerup', function () { clearTimeout(tmr); });
    el.addEventListener('pointermove', function () { clearTimeout(tmr); });
  }
}
function applyEdits(list) {
  if (!list || !list.length) return;
  for (var i = 0; i < list.length; i++) {
    var e = list[i], m = MSG_MAP[e.id];
    if (!m) continue;
    var del = e.deleted_for_all ? 1 : 0;
    if (m.body === (e.body || '') && (m.edited_at || 0) === (e.edited_at || 0) && (m.deleted_for_all ? 1 : 0) === del) continue;
    m.body = e.body || '';
    m.edited_at = e.edited_at || 0;
    if (del) { m.deleted_for_all = 1; m.media_id = null; m.media_kind = null; m.poll_id = null; }
    var el = document.querySelector('#msgs .bub[data-mid="' + m.id + '"]');
    if (el && el.parentNode) {
      var wrap = el.parentNode.classList && el.parentNode.classList.contains('mwrap') ? el.parentNode : el;
      var tmp = document.createElement('div');
      tmp.innerHTML = msgHTML(m);
      var node = tmp.firstChild;
      if (node) wrap.parentNode.replaceChild(node, wrap);
    }
  }
}
function repaintMsgs() {
  var box = $('msgs');
  var h = '', prev = '';
  var ids = Object.keys(MSG_MAP).map(Number).filter(function (n) { return n > 0; }).sort(function (a, b) { return a - b; });
  var pend = Object.keys(MSG_MAP).map(Number).filter(function (n) { return n < 0; });
  for (var i = 0; i < ids.length; i++) {
    var m = MSG_MAP[ids[i]];
    var dl = dayLabel(m.created_at);
    if (dl !== prev) { h += '<div class="daysep"><span>' + E(dl) + '</span></div>'; prev = dl; }
    h += msgHTML(m);
  }
  for (var pi = 0; pi < pend.length; pi++) h += msgHTML(MSG_MAP[pend[pi]]);
  box.innerHTML = h || '<div class="empty inthread"><div class="ico">' + IC.chat(42) + '</div><b>' + E(t('thread.startTitle')) + '</b><p>' + E(t('thread.startBody')) + '</p></div>';
  box.setAttribute('data-lastday', prev);
  bindMsgs();
  box.scrollTop = box.scrollHeight;
}

/* ---------- send ---------- */
function albumHTML(ids) {
  var n = ids.length, show = ids.slice(0, 4), h = '';
  var cls = n === 2 ? 'two' : (n === 3 ? 'three' : 'four');
  h += '<div class="malbum ' + cls + '">';
  for (var i = 0; i < show.length; i++) {
    var u = photoURL(show[i]);
    var extra = (i === 3 && n > 4) ? '<span class="more">+' + (n - 4) + '</span>' : '';
    if (DATA_SAVER) h += '<span class="acell lazypic" data-img="' + u + '">' + E(LANG === 'ar' ? 'اضغط للتحميل' : 'Tap to load') + extra + '</span>';
    else h += '<span class="acell"><img src="' + u + '" alt="" loading="lazy" decoding="async" data-img="' + u + '">' + extra + '</span>';
  }
  h += '</div>';
  return h;
}
/* ---------- الرسالة تظهر فورًا على الشاشة، والإرسال بيتم في الخلفية ---------- */
var TMP_SEQ = 0;
function nextTmpId() { TMP_SEQ = (TMP_SEQ + 1) % 100000; return -(Date.now() * 100 + TMP_SEQ); }
function isPlainTextSend(p) {
  if (!p || typeof p.body !== 'string' || !p.body) return false;
  return !(p.photo || p.album || p.video || p.voice || p.file || p.poll || p.loc || p.sticker || p.psticker || p.at || p.psticker);
}
/* صندوق الرسايل اللي لسه مابعتتش: بتتحفظ على الجهاز وتنطلق لوحدها لما النت يرجع */
var OUTBOX_KEY = 'kc_outbox_v1';
function outboxAll() { try { return JSON.parse(localStorage.getItem(OUTBOX_KEY) || '[]') || []; } catch (e) { return []; } }
function outboxSet(list) { try { localStorage.setItem(OUTBOX_KEY, JSON.stringify(list || [])); } catch (e) {} }
function outboxPut(item) { var l = outboxAll().filter(function (x) { return x.lid !== item.lid; }); l.push(item); outboxSet(l); }
function outboxDrop(lid) { outboxSet(outboxAll().filter(function (x) { return x.lid !== lid; })); }
function outboxFor(chatId, type) { return outboxAll().filter(function (x) { return Number(x.chatId) === Number(chatId) && (x.type || 'c') === (type || 'c'); }); }
var PEND = {};
function pendBubble(payload, rq, lid, createdAt) {
  var m = { id: nextTmpId(), sender_id: ME.id, body: payload.body || '', created_at: createdAt || Date.now(), pending: 1, local: 1 };
  if (rq) m.reply = rq;
  m._pl = payload;
  m.lid = lid || ('q' + Date.now() + Math.floor(Math.random() * 9999));
  MSG_MAP[m.id] = m;
  PEND[m.lid] = m;
  appendMsgs([m], null);
  var nd = document.querySelector('#msgs .bub[data-mid="' + m.id + '"]');
  if (nd) { try { nd.setAttribute('data-lid', m.lid); } catch (e) {} }
  return m;
}
function pendQueue(m) {
  m.pending = 0; m.queued = 1; m.failed = 0;
  pendRepaint(m);
  if (m._pl && m.lid) outboxPut({ lid: m.lid, mid: m.id, chatId: Number(m._pl.id || (CUR ? CUR.id : 0)), type: m._grp ? 'g' : 'c', body: m._pl.body || '', createdAt: m.created_at });
}
/* لو تاب تاني بعت الرسالة، شيل فقاعة «هتتبعت» القديمة من هنا */
function outboxPrune(chatId, type) {
  var list = outboxFor(chatId, type || 'c'), ids = {};
  for (var i = 0; i < list.length; i++) ids[list[i].lid] = 1;
  for (var lid in PEND) {
    var m = PEND[lid];
    if (!m || !m.queued || ids[lid]) continue;
    var w = pendNode(m);
    if (w && w.parentNode) w.parentNode.removeChild(w);
    delete MSG_MAP[m.id];
    delete PEND[lid];
  }
}
/* رجّع الرسايل المنتظرة لأي محادثة بتتفتح */
function outboxRestore(chatId, type) {
  outboxPrune(chatId, type);
  var list = outboxFor(chatId, type || 'c');
  for (var i = 0; i < list.length; i++) {
    var it = list[i];
    var exists = false;
    for (var k in MSG_MAP) { if (MSG_MAP[k] && MSG_MAP[k].lid === it.lid) { exists = true; break; } }
    if (exists) continue;
    var payload = { body: it.body };
    if ((type || 'c') === 'c') payload.id = Number(chatId); else { payload.action = 'send'; payload.id = Number(chatId); }
    var m = pendBubble(payload, null, it.lid, it.createdAt);
    m.pending = 0; m.queued = 1;
    if ((type || 'c') === 'g') m._grp = 1;
    pendRepaint(m);
  }
}
/* محاولة إرسال كل اللي في الصندوق */
var OUTBOX_BUSY = 0;
function outboxFlush() {
  if (OUTBOX_BUSY || !ME) return;
  var list = outboxAll();
  if (!list.length) return;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
  OUTBOX_BUSY = 1;
  var i = 0;
  function next() {
    if (i >= list.length) { OUTBOX_BUSY = 0; return; }
    var it = list[i++];
    var shown = PEND[it.lid] || null;
    if (!shown) { for (var k in MSG_MAP) { if (MSG_MAP[k] && MSG_MAP[k].lid === it.lid) { shown = MSG_MAP[k]; break; } } }
    if (shown && CUR && Number(CUR.id) === Number(it.chatId)) {
      shown.failed = 0; shown.queued = 0; shown.pending = 1;
      pendRepaint(shown);
      deliverMsg(shown._pl || { body: it.body, id: Number(it.chatId) }, shown, shown._after, !!shown._grp);
      setTimeout(next, 400);
      return;
    }
    dropStaleBubble(it);
    var payload = { body: it.body, id: Number(it.chatId) };
    if ((it.type || 'c') === 'g') { payload.action = 'send'; payload.id = Number(it.chatId); }
    api((it.type || 'c') === 'g' ? '/api/groups' : '/api/chat', payload, (it.type || 'c') === 'g' ? undefined : unlockedTok()).then(function (r) {
      if (r.ok) outboxDrop(it.lid);
      setTimeout(next, 300);
    });
  }
  next();
}
setInterval(outboxFlush, 12000);
function dropStaleBubble(it) {
  if (!it || !it.lid) return;
  var el = document.querySelector('#msgs .bub[data-lid="' + it.lid + '"]') || (it.mid ? document.querySelector('#msgs .bub[data-mid="' + it.mid + '"]') : null);
  if (!el) return;
  var w = el.parentNode;
  if (w && w.parentNode) w.parentNode.removeChild(w);
  delete PEND[it.lid];
  if (it.mid) delete MSG_MAP[it.mid];
}
function pendNode(m) {
  var el = document.querySelector('#msgs .bub[data-mid="' + m.id + '"]');
  if (!el && m && m.lid) el = document.querySelector('#msgs .bub[data-lid="' + m.lid + '"]');
  if (!el) return null;
  return el.parentNode && el.parentNode.classList && el.parentNode.classList.contains('mwrap') ? el.parentNode : el;
}
function pendRepaint(m) {
  var wrap = pendNode(m);
  if (!wrap || !wrap.parentNode) return;
  var tmp = document.createElement('div');
  tmp.innerHTML = msgHTML(m);
  var node = tmp.firstChild;
  if (node) {
    if (m.lid) { try { node.setAttribute('data-lid', m.lid); } catch (e) {} }
    wrap.parentNode.replaceChild(node, wrap);
  }
  bindMsgs();
}
function pendDone(m) {
  if (m && m.lid) delete PEND[m.lid];
  var wrap = pendNode(m);
  if (wrap && wrap.parentNode) wrap.parentNode.removeChild(wrap);
  delete MSG_MAP[m.id];
}
function pendFail(m, msg) {
  m.pending = 0; m.failed = 1;
  pendRepaint(m);
  if (msg) toast(msg);
}
function pendRetry(m) {
  if (!m || !(m.failed || m.queued)) return;
  m.failed = 0; m.queued = 0; m.pending = 1;
  pendRepaint(m);
  deliverMsg(m._pl, m, m._after, !!m._grp);
}
/* لما النت يرجع، أي رسالة فشلت تتحاول تتبعت لوحدها */
var OUTBOX_RETRYING = 0;
window.addEventListener('online', function () {
  setTimeout(function () {
    var ids = Object.keys(MSG_MAP);
    for (var i = 0; i < ids.length; i++) {
      var m = MSG_MAP[ids[i]];
      if (m && m.failed && m._pl) pendRetry(m);
    }
    outboxFlush();
  }, 800);
});
function deliverMsg(payload, tmp, after, isGroup) {
  var path = isGroup ? '/api/groups' : '/api/chat';
  api(path, payload, isGroup ? undefined : unlockedTok()).then(function (r) {
    if (!isGroup && r.status === 423) { askPin(); if (tmp) pendFail(tmp, ''); return; }
    if (!r.ok) {
      if (tmp && (r.status === 0 || !navigator.onLine)) { pendQueue(tmp); toast('النت ضعيف — الرسالة هتتبعت أول ما النت يرجع'); return; }
      var c = r.d && r.d.error;
      var msg = null;
      if (c === 'blocked') msg = t('blocked.other');
      else if (c === 'blocked_self') msg = t('blocked.selfFail');
      else msg = (r.d && r.d.message) || t('common.error');
      if (tmp) { outboxDrop(tmp.lid); pendFail(tmp, msg + ' — اضغط على الرسالة وحاول تاني'); }
      else toast(msg);
      return;
    }
    if (r.d.message) {
      var m = r.d.message;
      if (!isGroup) { m.sender_id = ME.id; m.delivered_at = null; m.read_at = null; }
      if (tmp && tmp.reply) m.reply = tmp.reply;
      if (tmp) { outboxDrop(tmp.lid); pendDone(tmp); }
      MSG_MAP[m.id] = m; LAST_ID = Math.max(LAST_ID, m.id);
      appendMsgs([m], null);
    }
    if (after) after(r.d);
  });
}
function sendMsg(payload, after) {
  if (!CUR) return;
  if (CUR.type === 'group') { sendGroupMsg(payload, after); return; }
  payload.id = CUR.id;
  var rq = null;
  if (REPLY_TO) {
    if (REPLY_TO.quote) {
      payload.quote = REPLY_TO.quote;
      rq = { id: 0, body: REPLY_TO.quote.body, media_kind: null, mine: false, name: REPLY_TO.quote.name };
    } else {
      payload.reply_to = REPLY_TO.id;
      rq = { id: REPLY_TO.id, body: REPLY_TO.body || '', media_kind: REPLY_TO.media_kind || null, mine: REPLY_TO.sender_id === (ME && ME.id) };
    }
    clearReply();
  }
  var tmp = isPlainTextSend(payload) ? pendBubble(payload, rq) : null;
  if (tmp) tmp._after = after;
  deliverMsg(payload, tmp, after);
}
function sendGroupMsg(payload, after) {
  payload.action = 'send'; payload.id = CUR.id;
  var grq = null;
  if (REPLY_TO) {
    payload.reply_to = REPLY_TO.id;
    grq = { id: REPLY_TO.id, body: REPLY_TO.body || '', media_kind: REPLY_TO.media_kind || null, mine: REPLY_TO.sender_id === (ME && ME.id) };
    clearReply();
  }
  var tmp = isPlainTextSend(payload) ? pendBubble(payload, grq) : null;
  if (tmp) { tmp._after = after; tmp._grp = 1; }
  deliverMsg(payload, tmp, after, true);
}
function sendText() {
  var el = $('msgInput'), v = el.value.trim();
  if (!v) return;
  if (v.length > 1000) v = v.slice(0, 1000);
  if (CUR) draftSet(CUR.type === 'group' ? 'g' : 'c', CUR.id, '');
  el.value = ''; el.style.height = 'auto';
  mnClose();
  mainMode();
  sendMsg({ body: v });
}

/* ---------- composer: photo ---------- */
var DOC_MAX = 10 * 1024 * 1024;
var DOC_CHUNK = 300 * 1024;
var DOC_EXTS = ['pdf', 'doc', 'docx'];
function sizeLabel(b) {
  b = Number(b) || 0;
  if (b < 1) return '';
  if (b < 1024) return b + ' بايت';
  if (b < 1024 * 1024) return Math.round(b / 1024) + ' كيلوبايت';
  return String(Math.round(b / 104857.6) / 10).replace('.', '٫') + ' ميجابايت';
}
function pickDocument() {
  var f = $('fileInput');
  f.value = '';
  f.accept = '.pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document';
  f.onchange = function () {
    var file = f.files && f.files[0]; if (!file) return;
    var ext = ((file.name || '').split('.').pop() || '').toLowerCase();
    if (DOC_EXTS.indexOf(ext) < 0) { toast('الملفات المدعومة: PDF أو Word فقط.'); return; }
    if (!file.size) { toast(t('common.error')); return; }
    if (file.size > DOC_MAX) { toast(t('menu.fileTooBig')); return; }
    readAndSendDoc(file);
  };
  f.click();
}
function b64parts(buf, size) {
  var bytes = new Uint8Array(buf), out = [];
  for (var i = 0; i < bytes.length; i += size) {
    var sub = bytes.subarray(i, i + size), str = '';
    for (var j = 0; j < sub.length; j += 0x8000) str += String.fromCharCode.apply(null, sub.subarray(j, j + 0x8000));
    out.push(btoa(str));
  }
  return out;
}
function readAndSendDoc(file) {
  var rd = new FileReader();
  rd.onerror = function () { toast(t('common.error')); };
  rd.onload = function () {
    var parts = b64parts(rd.result, DOC_CHUNK);
    if (!parts.length) { toast(t('common.error')); return; }
    var isG = !!(CUR && CUR.type === 'group');
    var fobj = { name: file.name, size: file.size, parts: parts };
    var payload = isG ? { action: 'send', id: CUR.id, file: fobj } : { id: CUR.id, file: fobj };
    var rq = null;
    if (REPLY_TO) {
      payload.reply_to = REPLY_TO.id;
      rq = { id: REPLY_TO.id, body: REPLY_TO.body || '', media_kind: REPLY_TO.media_kind || null, mine: REPLY_TO.sender_id === (ME && ME.id) };
      clearReply();
    }
    upDoc(payload, file.size, rq, isG ? '/api/groups' : '/api/chat');
  };
  rd.readAsArrayBuffer(file);
}
function upDoc(payload, fsize, rq, path) {
  toast('جارٍ إرسال الملف…');
  var xh = new XMLHttpRequest();
  xh.open('POST', path || '/api/chat', true);
  xh.setRequestHeader('content-type', 'application/json');
  var tok = unlockedTok(); if (tok) xh.setRequestHeader('x-unlock', tok);
  xh.upload.onprogress = function (e) {
    if (!e.lengthComputable) return;
    toast('جارٍ إرسال الملف… ' + Math.min(99, Math.round((e.loaded / e.total) * 100)) + '٪');
  };
  xh.onerror = function () { toast(t('common.net')); };
  xh.onload = function () {
    var d = {};
    try { d = JSON.parse(xh.responseText || '{}') || {}; } catch (e) { d = {}; }
    if (xh.status === 423) { askPin(); return; }
    if (xh.status < 200 || xh.status >= 300) { toast(d.message || t('common.error')); return; }
    if (d.message) {
      var m = d.message; m.sender_id = ME.id; m.delivered_at = null; m.read_at = null; m.media_bytes = fsize;
      if (rq) m.reply = rq;
      MSG_MAP[m.id] = m; LAST_ID = Math.max(LAST_ID, m.id);
      appendMsgs([m], null);
      toast('تم إرسال الملف');
    }
  };
  xh.send(JSON.stringify(payload));
}

function pickPhoto() {
  var f = $('fileInput');
  f.value = '';
  f.accept = 'image/*';
  f.multiple = true;
  f.onchange = function () {
    var files = [].slice.call(f.files || []).slice(0, 10);
    if (!files.length) return;
    toast(files.length > 1 ? ('جارٍ تجهيز ' + files.length + ' صور…') : t('common.now'));
    Promise.all(files.map(function (file) {
      return compressImage(file, 1024, 0.8, 220 * 1024);
    })).then(function (list) {
      var out = [];
      for (var i = 0; i < list.length; i++) if (list[i]) out.push(list[i]);
      if (!out.length) { toast(t('common.error')); return; }
      if (out.length === 1) sendMsg({ photo: out[0] });
      else sendMsg({ album: out });
    });
  };
  f.click();
}
var VIDEO_MAX = 8 * 1024 * 1024;
function pickVideo() {
  var f = $('fileInput'); f.value = '';
  f.accept = 'video/*'; f.multiple = false;
  f.onchange = function () {
    var file = f.files && f.files[0]; if (!file) return;
    if (file.size > VIDEO_MAX) { toast(LANG === 'ar' ? 'الفيديو أكبر من ٨ ميجا. جرّب مقطع أقصر.' : 'Video is over 8 MB'); return; }
    toast(LANG === 'ar' ? 'جارٍ إرسال الفيديو…' : 'Sending video…');
    var rd = new FileReader();
    rd.onerror = function () { toast(t('common.error')); };
    rd.onload = function () {
      var parts = b64parts(rd.result, DOC_CHUNK);
      if (!parts.length) { toast(t('common.error')); return; }
      var done = false;
      var url = URL.createObjectURL(file);
      var v = document.createElement('video');
      v.preload = 'metadata';
      var go = function (dur) {
        if (done) return;
        done = true;
        try { URL.revokeObjectURL(url); } catch (e) {}
        sendMsg({ video: { name: file.name || 'video.mp4', mime: file.type || 'video/mp4', size: file.size, parts: parts }, duration: dur || 0 });
      };
      v.onloadedmetadata = function () { go(Math.round(v.duration || 0)); };
      v.onerror = function () { go(0); };
      v.src = url;
      setTimeout(function () { go(0); }, 5000);
    };
    rd.readAsArrayBuffer(file);
  };
  f.click();
}
function webpSupported() {
  try {
    var c = document.createElement('canvas'); c.width = 1; c.height = 1;
    return c.toDataURL('image/webp').indexOf('data:image/webp') === 0;
  } catch (e) { return false; }
}
var WEBP_OK = null;
/* WebP keeps the same picture at roughly a third of the JPEG size, which is what the
   app stores and every viewer downloads. Falls back to JPEG where it is unsupported. */
function compressImage(file, maxDim, q, maxBytes) {
  return new Promise(function (resolve) {
    var img = new Image(), url = URL.createObjectURL(file);
    img.onload = function () {
      var w = img.width, h = img.height;
      var sc = Math.min(1, maxDim / Math.max(w, h));
      w = Math.round(w * sc); h = Math.round(h * sc);
      var cv = document.createElement('canvas'); cv.width = w; cv.height = h;
      cv.getContext('2d').drawImage(img, 0, 0, w, h);
      if (WEBP_OK === null) WEBP_OK = webpSupported();
      var type = WEBP_OK ? 'image/webp' : 'image/jpeg';
      var qq = q, out = cv.toDataURL(type, qq);
      while (out.length * 0.75 > maxBytes && qq > 0.35) {
        qq -= 0.1; out = cv.toDataURL(type, qq);
      }
      URL.revokeObjectURL(url);
      resolve(out);
    };
    img.onerror = function () { resolve(null); };
    img.src = url;
  });
}

/* ---------- composer: voice ---------- */
var MAXREC = 60;
var VTT = { rec: null, text: '', on: false };
/* مقفول لحد ما صاحب التطبيق يقرر طريقة التحويل. مفيش أي صوت بيتبعت لمحرك تعرّف كلام وقت التسجيل. */
var VTR_AUTO = false;
function vttStart() {
  VTT.text = ''; VTT.on = false;
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return;
  try {
    VTT.rec = new SR();
    VTT.rec.lang = 'ar-EG';
    VTT.rec.continuous = true;
    VTT.rec.interimResults = true;
    VTT.rec.onresult = function (e) {
      var t = '';
      for (var i = 0; i < e.results.length; i++) t += e.results[i][0].transcript + ' ';
      VTT.text = t.replace(/\s+/g, ' ').trim();
      VTT.on = true;
      var el = document.getElementById('recText');
      if (el) el.textContent = VTT.text;
    };
    VTT.rec.onerror = function () {};
    VTT.rec.start();
  } catch (e) { VTT.rec = null; }
}
function vttStop() {
  if (VTT.rec) { try { VTT.rec.stop(); } catch (e) {} VTT.rec = null; }
  return VTT.text;
}
function durLabel(s) { s = Math.max(0, Math.round(Number(s) || 0)); var m = Math.floor(s / 60), r = s % 60; var out = m + ':' + (r < 10 ? '0' : '') + r; return LANG === 'ar' ? arDigits(out) : out; }
function toggleRec() {
  if (REC) { stopRec(true); return; }
  if (!navigator.mediaDevices || !window.MediaRecorder) { toast(t('thread.micBlocked')); return; }
  navigator.mediaDevices.getUserMedia({ audio: AUDIO_CONSTRAINTS }).then(function (stream) {
    RECCH = [];
    var mr, mo = { audioBitsPerSecond: 64000 };
    var cands = ['audio/webm;codecs=opus', 'audio/ogg;codecs=opus', 'audio/webm', 'audio/mp4'];
    for (var ci = 0; ci < cands.length; ci++) {
      try { if (window.MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(cands[ci])) { mo.mimeType = cands[ci]; break; } } catch (e) {}
    }
    try { mr = new MediaRecorder(stream, mo); }
    catch (e) { try { mr = new MediaRecorder(stream); } catch (e2) { toast(t('thread.micBlocked')); return; } }
    REC = mr; RECT0 = Date.now();
    mr.ondataavailable = function (e) { if (e.data.size) RECCH.push(e.data); };
    mr.onstop = function () {
      var vtext = vttStop();
      stream.getTracks().forEach(function (tr) { tr.stop(); });
      var dur = Math.min(MAXREC, Math.round((Date.now() - RECT0) / 1000));
      var blob = new Blob(RECCH, { type: mr.mimeType || 'audio/webm' });
      REC = null; clearInterval(RECTIMER);
      $('recBar').classList.add('hidden');
      $('cmpBar').classList.remove('hidden');
      mainMode();
      if (!REC_SEND) { REC_SEND = false; return; }
      REC_SEND = false;
      if (dur < 1) { toast(t('thread.tooShort')); return; }
      var fr = new FileReader();
      fr.onload = function () {
        var url = String(fr.result);
        if (url.length > 1080000) { toast(t('thread.audioBig')); return; }
        sendMsg({ voice: url, duration: dur, vtr: vtext });
      };
      fr.readAsDataURL(blob);
    };
    mr.start();
    if (VTR_AUTO) vttStart();
    $('cmpBar').classList.add('hidden');
    var bar = $('recBar'); bar.classList.remove('hidden', 'warn');
    $('recTime').textContent = '0:00';
    toast(t('thread.recording'));
    RECTIMER = setInterval(function () {
      var el = Math.min(MAXREC, (Date.now() - RECT0) / 1000);
      var mm = Math.floor(el / 60), ss = Math.floor(el % 60);
      $('recTime').textContent = mm + ':' + (ss < 10 ? '0' : '') + ss;
      if (el > MAXREC - 15) bar.classList.add('warn');
      if (el >= MAXREC) stopRec(true);
    }, 250);
  }).catch(function (err) {
    var name = (err && err.name) || '';
    if (name === 'NotAllowedError' || name === 'SecurityError') toast(t('thread.micBlocked'));
    else if (name === 'NotFoundError') toast(t('thread.micBlocked'));
    else toast(t('thread.micBlocked'));
  });
}
function stopRec(send) {
  REC_SEND = !!send;
  if (REC && REC.state !== 'inactive') REC.stop();
  else { clearInterval(RECTIMER); $('recBar').classList.add('hidden'); $('cmpBar').classList.remove('hidden'); }
}

/* ---------- message menu ---------- */
var REPORT_REASONS = [['spam', 'سبام'], ['harassment', 'تحرش أو سب'], ['impersonation', 'انتحال شخصية'], ['inappropriate', 'محتوى مسيء'], ['other', 'شيء آخر']];
function reportSheet(type, id, label) {
  var ar = LANG === 'ar';
  var h = sheetHead(ar ? 'بلّغ' : 'Report');
  h += '<div class="sbody"><p class="note">' + E(label || '') + '</p><div class="shlist" id="rpList">';
  for (var i = 0; i < REPORT_REASONS.length; i++) {
    h += '<button data-rs="' + REPORT_REASONS[i][0] + '"><span>' + E(REPORT_REASONS[i][1]) + '</span></button>';
  }
  h += '</div><textarea id="rpNote" maxlength="200" placeholder="' + E(ar ? 'اكتب تفاصيل لو حابب (اختياري)' : 'Add a note (optional)') + '" style="margin-top:10px"></textarea>' +
    '<div class="note" style="margin-top:8px">' + E(ar ? 'يصل البلاغ إلى صاحب التطبيق فقط. لن يُخبر من تبلغ عنه، ولن يعرف من أبلغ.' : 'Only the app owner sees this report. The person you report is not told.') + '</div>' +
    '<button class="btn" id="rpSend" disabled>' + E(ar ? 'ابعت البلاغ' : 'Send report') + '</button></div>';
  openSheet(h); bindSheetClose();
  var reason = '', reasonTxt = '';
  var bs = $('sheet').querySelectorAll('[data-rs]');
  for (var j = 0; j < bs.length; j++) {
    bs[j].onclick = function () {
      reason = this.getAttribute('data-rs');
      reasonTxt = this.innerText.trim();
      for (var k = 0; k < bs.length; k++) bs[k].className = (bs[k] === this) ? 'on' : '';
      $('rpSend').disabled = false;
    };
  }
  $('rpSend').onclick = function () {
    if (!reason) return;
    var note = ($('rpNote').value || '').trim();
    var full = note ? (reasonTxt + ': ' + note) : reasonTxt;
    var call = (type === 'cpost')
      ? api('/api/mod', { action: 'report', post_id: id, reason: full })
      : api('/api/report', { type: type, id: id, reason: full });
    call.then(function (r) {
      closeSheet();
      if (!r.ok) { toast((r.d && r.d.message) || (ar ? 'مقدرناش نبعت البلاغ' : 'Could not send')); return; }
      toast(ar ? 'وصلنا البلاغ، والمحتوى اتشال لحد ما الإدارة تراجعه' : 'Report received');
      if (type === 'cpost') loadCommunity(COMM_SPACE);
    });
  };
}
function modKind(k, ar) {
  if (k === 'remove') return ar ? 'شيل محتوى' : 'removed';
  if (k === 'suspend') return ar ? 'إيقاف' : 'suspended';
  if (k === 'restore') return ar ? 'استرجاع' : 'restored';
  return ar ? 'مسح عقوبة' : 'cleared';
}
function modSheet() {
  var ar = LANG === 'ar';
  var h = sheetHead(ar ? 'البلاغات والعقوبات' : 'Reports');
  h += '<div class="sbody"><div id="modBox" class="hint">' + E(ar ? 'لحظة…' : 'Loading…') + '</div></div>';
  openSheet(h); bindSheetClose();
  api('/api/mod').then(function (r) {
    var box = $('modBox'); if (!box) return;
    if (!r.ok) { box.innerHTML = E(ar ? 'هذه الصفحة لصاحب التطبيق فقط' : 'Owner only'); return; }
    var out = '', i;
    var reps = r.d.reports || [];
    out += '<h4 class="modh">' + E(ar ? 'بلاغات جديدة' : 'New reports') + '</h4>';
    if (!reps.length) out += '<p class="note">' + E(ar ? 'لا توجد بلاغات جديدة' : 'No new reports') + '</p>';
    for (i = 0; i < reps.length; i++) {
      var x = reps[i];
      out += '<div class="modrow"><b>' + E(x.author_name || x.author_username || '') + '</b>' +
        '<p>' + E(String(x.post_body || '').slice(0, 120)) + '</p>' +
        '<i>' + E(x.reason || '') + ' · ' + E(ago(x.created_at)) + '</i>' +
        '<div class="modbtns"><button data-rest="' + x.id + '">' + E(ar ? 'رجّع المنشور' : 'Restore') + '</button>' +
        '<button data-dism="' + x.id + '">' + E(ar ? 'تجاهل' : 'Dismiss') + '</button></div></div>';
    }
    var qreps = r.d.qaReports || [];
    out += '<h4 class="modh">' + E(ar ? 'بلاغات الأسئلة المجهولة' : 'Question reports') + '</h4>';
    if (!qreps.length) out += '<p class="note">' + E(ar ? 'لا توجد بلاغات على الأسئلة' : 'No question reports') + '</p>';
    for (i = 0; i < qreps.length; i++) {
      var qr = qreps[i];
      out += '<div class="modrow"><b>' + E(ar ? 'سؤال مجهول' : 'Anonymous question') + '</b>' +
        '<p>' + E(String(qr.body || '').slice(0, 120)) + '</p>' +
        '<i>' + E(ar ? (arDigits(qr.n) + ' بلاغ') : (qr.n + ' reports')) + ' · ' + E(ago(qr.last)) + (qr.hidden ? ' · ' + E(ar ? 'متشال' : 'hidden') : '') + '</i>' +
        '<div class="modbtns"><button data-qrst="' + qr.qid + '">' + E(ar ? 'رجّع السؤال' : 'Restore') + '</button>' +
        '<button data-qdis="' + qr.qid + '">' + E(ar ? 'امسح البلاغات' : 'Dismiss') + '</button></div></div>';
    }
    out += '<h4 class="modh">' + E(ar ? 'حد الأسئلة المجهولة' : 'Question limit') + '</h4>';
    out += '<div class="modrow"><p>' + E(ar ? 'أقصى عدد أسئلة في اليوم للواحد' : 'Max questions per person per day') + '</p>' +
      '<div class="modbtns"><input class="inp" id="qaLimitIn" type="text" inputmode="numeric" value="' + (ar ? arDigits(Number(r.d.qaLimit || 20)) : Number(r.d.qaLimit || 20)) + '" style="max-width:90px;text-align:center"><button id="qaLimitSave">' + E(ar ? 'حفظ' : 'Save') + '</button></div></div>';
    var pens = r.d.penalties || [];
    if (pens.length) {
      out += '<h4 class="modh">' + E(ar ? 'حسابات موقوفة' : 'Suspended') + '</h4>';
      for (i = 0; i < pens.length; i++) {
        var pn = pens[i];
        out += '<div class="modrow"><b>' + E(pn.user_name || '') + '</b><i>' + E(pn.reason || '') + ' · ' + E(new Date(pn.until).toLocaleString(ar ? 'ar-EG' : 'en-GB')) + '</i>' +
          '<div class="modbtns"><button data-clr="' + pn.user_id + '">' + E(ar ? 'امسح العقوبة' : 'Clear penalty') + '</button></div></div>';
      }
    }
    var logs = r.d.logs || [];
    if (logs.length) {
      out += '<h4 class="modh">' + E(ar ? 'السجل' : 'Log') + '</h4>';
      for (i = 0; i < logs.length; i++) {
        var lg = logs[i];
        out += '<div class="modlog">' + E(lg.user_name || '') + ' · ' + E(modKind(lg.kind, ar)) + ' · ' + E(lg.reason || '') + ' · ' + E(ago(lg.created_at)) + (lg.undone ? ' · ' + E(ar ? 'مرجّع' : 'undone') : '') + '</div>';
      }
    }
    box.innerHTML = out;
    var bt = box.querySelectorAll('[data-rest]');
    for (i = 0; i < bt.length; i++) {
      bt[i].onclick = function () {
        api('/api/mod', { action: 'restore', report_id: Number(this.getAttribute('data-rest')) }).then(function (rr) {
          if (!rr.ok) { toast(t('common.error')); return; }
          toast(ar ? 'المنشور رجع' : 'Restored'); modSheet();
        });
      };
    }
    var bd = box.querySelectorAll('[data-dism]');
    for (i = 0; i < bd.length; i++) {
      bd[i].onclick = function () {
        api('/api/mod', { action: 'dismiss', report_id: Number(this.getAttribute('data-dism')) }).then(function (rr) {
          if (!rr.ok) { toast(t('common.error')); return; }
          modSheet();
        });
      };
    }
    var bc = box.querySelectorAll('[data-clr]');
    for (i = 0; i < bc.length; i++) {
      bc[i].onclick = function () {
        api('/api/mod', { action: 'clear', user_id: Number(this.getAttribute('data-clr')) }).then(function (rr) {
          if (!rr.ok) { toast(t('common.error')); return; }
          toast(ar ? 'العقوبة اتشالت' : 'Penalty cleared'); modSheet();
        });
      };
    }
    var bq1 = box.querySelectorAll('[data-qrst]');
    for (i = 0; i < bq1.length; i++) {
      bq1[i].onclick = function () {
        api('/api/qa', { action: 'restore', qid: Number(this.getAttribute('data-qrst')) }).then(function (rr) {
          if (!rr.ok) { toast(t('common.error')); return; }
          toast(ar ? 'السؤال رجع' : 'Restored'); modSheet();
        });
      };
    }
    var bq2 = box.querySelectorAll('[data-qdis]');
    for (i = 0; i < bq2.length; i++) {
      bq2[i].onclick = function () {
        api('/api/qa', { action: 'dismiss', qid: Number(this.getAttribute('data-qdis')) }).then(function (rr) {
          if (!rr.ok) { toast(t('common.error')); return; }
          modSheet();
        });
      };
    }
    var bq3 = $('qaLimitSave');
    if (bq3) bq3.onclick = function () {
      var raw = (($('qaLimitIn') || {}).value || '').replace(/[٠-٩]/g, function (c) { return String('٠١٢٣٤٥٦٧٨٩'.indexOf(c)); });
      var v = Number(raw || 0);
      api('/api/qa', { action: 'limit', limit: v }).then(function (rr) {
        if (!rr.ok) { toast((rr.d && rr.d.message) || t('common.error')); return; }
        toast(ar ? 'اتحفظ' : 'Saved');
      });
    };
  });
}
function myReports() {
  var h = sheetHead(lang() === 'ar' ? 'بلاغاتي' : 'My reports');
  h += '<div class="sbody"><div id="mrList" class="hint">Loading…</div></div>';
  openSheet(h); bindSheetClose();
  api('/api/report').then(function (r) {
    var box = $('mrList'); if (!box) return;
    var rs = (r.d && r.d.reports) || [];
    if (!rs.length) { box.innerHTML = E(lang() === 'ar' ? 'لا توجد بلاغات منك' : 'You have not reported anything.'); return; }
    var out = '';
    for (var i = 0; i < rs.length; i++) {
      out += '<div class="cpost" style="margin:8px 0"><p style="font-size:13px">' + E(rs[i].reason || rs[i].type) + '</p>' +
        '<div class="cmeta"><span>' + E(ago(rs[i].created_at)) + '</span><span>·</span><span>' + (rs[i].handled ? 'Reviewed' : 'Waiting for review') + '</span></div></div>';
    }
    box.innerHTML = out;
    box.className = '';
  });
}
var QUICK_EMOJI = ['👍', '❤️', '😂', '😮', '😢', '🙏', '🔥', '🎉'];
var REPLY_TO = null;
function replyPreview(m) {
  if (m.media_kind === 'photo') return m.body || 'صورة';
  if (m.media_kind === 'voice') return m.body || 'رسالة صوتية';
  if (m.media_kind === 'sticker') return 'ملصق';
  if (m.media_kind === 'file') return m.media_name || 'ملف';
  if (m.media_kind === 'album') {
    var an = 0;
    try { an = (JSON.parse(m.body || '[]') || []).length; } catch (e) { an = 0; }
    return 'ألبوم صور (' + an + ')';
  }
  return m.body || '';
}
var PREPLY = null;
function privateReply(m) {
  if (!CUR || CUR.type !== 'group' || !CUR.data) return;
  var uname = m.username || '';
  if (!uname) {
    var mem = (CUR.data.group && CUR.data.group.members) || [];
    for (var i = 0; i < mem.length; i++) if (mem[i].id === m.sender_id) uname = mem[i].username;
  }
  if (!uname) { toast(LANG === 'ar' ? 'تعذّر فتح محادثة خاصة' : 'Could not open a private chat'); return; }
  var gname = (CUR.data.group && CUR.data.group.name) || '';
  PREPLY = { username: uname, quote: { name: gname, body: replyPreview(m), gid: CUR.id } };
  openChat(null, uname);
}
function applyPreply() {
  if (!PREPLY || !CUR || !CUR.data || !CUR.data.other) return;
  if (String(CUR.data.other.username || '').toLowerCase() !== String(PREPLY.username).toLowerCase()) return;
  var q = PREPLY.quote; PREPLY = null;
  REPLY_TO = { id: 0, quote: q, sender_id: 0 };
  var bar = $('replyBar');
  if (!bar) return;
  if ($('rbName')) $('rbName').textContent = (LANG === 'ar' ? 'رد خاص · ' : 'Private reply · ') + q.name;
  if ($('rbText')) $('rbText').textContent = q.body;
  bar.classList.remove('hidden');
  var x = $('rbX'); if (x) x.onclick = clearReply;
  var inp = $('msgInput'); if (inp) inp.focus();
}
function setReply(m) {
  REPLY_TO = m;
  var bar = $('replyBar'); if (!bar) return;
  $('rbName').textContent = (m.sender_id === (ME && ME.id)) ? t('menu.you') : ((CUR && CUR.data && CUR.data.other && CUR.data.other.name) || '');
  $('rbText').textContent = replyPreview(m);
  bar.classList.remove('hidden');
  var x = $('rbX'); if (x) x.onclick = clearReply;
  var inp = $('msgInput'); if (inp) inp.focus();
}
function clearReply() {
  REPLY_TO = null;
  var bar = $('replyBar'); if (bar) bar.classList.add('hidden');
}
function paintPinBar(p) {
  var bar = $('pinBar'); if (!bar) return;
  if (!p) { bar.classList.add('hidden'); bar.innerHTML = ''; bar.onclick = null; return; }
  bar.innerHTML = '<b>' + E(t('menu.pinned')) + '</b><span class="ptxt">' + E(replyPreview(p)) + '</span><button class="px" id="pinX">✕</button>';
  bar.classList.remove('hidden');
  bar.onclick = function (e) {
    if (e.target && e.target.id === 'pinX') {
      e.stopPropagation();
      var isG = !!(CUR && CUR.type === 'group');
      var req = isG
        ? api('/api/groups', { action: 'unpin', id: CUR.id, message_id: p.id })
        : api('/api/msg-act', { action: 'unpin', id: p.id });
      req.then(function () { if (isG) refreshGroupPin(); else loadPin(CUR.id); });
      return;
    }
    jumpTo(p.id);
  };
}
function refreshGroupPin() {
  if (!CUR || CUR.type !== 'group') return;
  api('/api/groups?pin=1&id=' + CUR.id).then(function (r) { paintPinBar(r.ok ? (r.d.pin || null) : null); });
}
function loadPin(chatId) {
  if (!CUR || CUR.type === 'group') { refreshGroupPin(); return; }
  api('/api/msg-act?pin=' + chatId).then(function (r) {
    paintPinBar(r.ok ? (r.d.pin || null) : null);
  });
}
var TS_TIMER = null;
var TS = { list: [], i: -1, q: '' };
function threadSearchOpen() {
  if (!CUR) return;
  $('thSearchBar').classList.remove('hidden');
  $('thSearchIn').value = '';
  $('thResults').classList.add('hidden');
  $('thResults').innerHTML = '';
  TS = { list: [], i: -1, q: '' };
  paintTsNav();
  setTimeout(function () { try { $('thSearchIn').focus(); } catch (e) {} }, 100);
}
function threadSearchClose() {
  var bar = $('thSearchBar');
  if (!bar || bar.classList.contains('hidden')) return;
  bar.classList.add('hidden');
  $('thResults').classList.add('hidden');
  $('thResults').innerHTML = '';
  $('thSearchIn').value = '';
  var cur = document.querySelectorAll('#msgs .tscur');
  for (var ci = 0; ci < cur.length; ci++) cur[ci].classList.remove('tscur');
  TS = { list: [], i: -1, q: '' };
  paintTsNav();
}
function threadSearchType() {
  var v = ($('thSearchIn').value || '').trim();
  var box = $('thResults');
  clearTimeout(TS_TIMER);
  if (v.length < 2) { box.classList.add('hidden'); box.innerHTML = ''; return; }
  TS_TIMER = setTimeout(function () {
    if (!CUR) return;
    var url = (CUR.type === 'group' ? '/api/groups?id=' + CUR.id : '/api/chat?id=' + CUR.id) + '&q=' + encodeURIComponent(v);
    api(url).then(function (r) {
      if (!CUR) return;
      if (!r.ok) { box.innerHTML = '<div class="hint">تعذر البحث الآن</div>'; box.classList.remove('hidden'); return; }
      var list = (r.d && r.d.results) || [];
      if (!list.length) { box.innerHTML = '<div class="hint">لا توجد رسائل فيها «' + E(v) + '»</div>'; box.classList.remove('hidden'); return; }
      var h = '';
      for (var i = 0; i < list.length; i++) {
        var x = list[i];
        var txt = x.body || (x.media_kind === 'photo' ? 'صورة' : x.media_kind === 'voice' ? 'رسالة صوتية' : x.media_kind === 'file' ? 'ملف' : '');
        var safe = E(txt);
        try { safe = safe.replace(new RegExp('(' + v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi'), '<mark>$1</mark>'); } catch (e) {}
        var who = x.sender_id === ME.id ? 'أنت' : (x.name || '');
        var dt = new Date(x.created_at);
        var dstr = dt.toLocaleDateString('ar-EG', { day: 'numeric', month: 'short' }) + ' · ' + tClock(x.created_at);
        h += '<button class="sres" data-mid="' + x.id + '"><span class="srs"><b>' + E(who) + '</b><span>' + E(dstr) + '</span></span><span class="srt">' + safe + '</span></button>';
      }
      box.innerHTML = h;
      box.classList.remove('hidden');
      TS.list = list; TS.q = v; TS.i = -1; paintTsNav();
      var bs = box.querySelectorAll('[data-mid]');
      for (var j = 0; j < bs.length; j++) bs[j].onclick = function () { goToMsg(Number(this.getAttribute('data-mid'))); };
    });
  }, 260);
}
function paintTsNav() {
  var n = $('thSearchN'); if (!n) return;
  var len = TS.list.length;
  var pv = $('thPrev'), nx = $('thNext');
  if (!len) { n.textContent = ''; if (pv) pv.disabled = true; if (nx) nx.disabled = true; return; }
  if (TS.i >= 0) n.textContent = fmtShort(TS.i + 1) + ' من ' + fmtShort(len);
  else n.textContent = len === 1 ? 'نتيجة واحدة' : len === 2 ? 'نتيجتان' : fmtShort(len) + ' نتائج';
  if (pv) pv.disabled = false;
  if (nx) nx.disabled = false;
}
function olderOnce() {
  return new Promise(function (res) {
    if (!CUR || OLDER_DONE) return res(0);
    var fid = firstMsgId();
    if (!fid) return res(0);
    var url = (CUR.type === 'group' ? '/api/groups?id=' + CUR.id : '/api/chat?id=' + CUR.id) + '&before=' + fid;
    api(url, undefined, unlockedTok()).then(function (r) {
      if (!r.ok || !r.d) return res(0);
      var list = r.d.messages || [];
      if (list.length < 30) OLDER_DONE = true;
      if (list.length) prependMsgs(list);
      res(list.length);
    });
  });
}
function loadUntilMsg(mid, cb) {
  var tries = 0;
  function step() {
    if (!CUR) return;
    if (document.querySelector('#msgs [data-mid="' + mid + '"]')) return cb(true);
    if (OLDER_DONE || tries >= 20) return cb(false);
    tries++;
    olderOnce().then(function (n) { if (!n) return cb(false); step(); });
  }
  step();
}
function threadSearchGo(d) {
  if (!TS.list.length) return;
  var box = $('thResults'); if (box) box.classList.add('hidden');
  TS.i = (TS.i + d + TS.list.length) % TS.list.length;
  paintTsNav();
  var mid = TS.list[TS.i].id;
  var el = document.querySelector('#msgs [data-mid="' + mid + '"]');
  if (el) { jumpTo(mid, true); return; }
  if (!CUR) return;
  loadUntilMsg(mid, function (ok) {
    if (ok) jumpTo(mid, true);
    else toast('لم يتم العثور على هذه الرسالة في المحادثة');
  });
}
function goToMsg(mid) {
  threadSearchClose();
  var el = document.querySelector('#msgs [data-mid="' + mid + '"]');
  if (el) { jumpTo(mid); return; }
  if (!CUR) return;
  var url = (CUR.type === 'group' ? '/api/groups?id=' + CUR.id : '/api/chat?id=' + CUR.id) + '&before=' + (mid + 1);
  api(url).then(function (r) {
    if (!r.ok || !CUR) return;
    LAST_ID = 0; $('msgs').innerHTML = ''; MSG_MAP = {};
    appendMsgs(r.d.messages || [], null, true);
    if (r.d.last_id) LAST_ID = r.d.last_id;
    setTimeout(function () { jumpTo(mid); }, 150);
  });
}
function jumpTo(mid, keep) {
  var el = document.querySelector('#msgs [data-mid="' + mid + '"]');
  if (!el) return;
  var prev = document.querySelectorAll('#msgs .tscur');
  for (var pi = 0; pi < prev.length; pi++) prev[pi].classList.remove('tscur');
  el.scrollIntoView({ block: 'center', behavior: 'smooth' });
  el.classList.add('flash');
  clearTimeout(el.__fl);
  el.__fl = setTimeout(function () { el.classList.remove('flash'); }, 2400);
  if (keep) el.classList.add('tscur');
}

function translateMsg(m) {
  if (!m || !m.body) return;
  if (m.tr) { m.tr = null; repaintMsgs(); return; }
  var target = LANG === 'ar' ? 'ar' : 'en';
  toast(LANG === 'ar' ? 'جارٍ الترجمة…' : 'Translating…');
  api('/api/tr', { text: m.body, to: target }).then(function (r) {
    if (!r.ok || !r.d || !r.d.text) { toast((r.d && r.d.message) || (LANG === 'ar' ? 'الترجمة غير متاحة الآن' : 'Translation unavailable')); return; }
    m.tr = r.d.text;
    repaintMsgs();
  });
}
function remindersGet() { try { var a = JSON.parse(localStorage.getItem('kc_reminds') || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
function remindersSave(a) { try { localStorage.setItem('kc_reminds', JSON.stringify(a)); } catch (e) {} }
function remindSheet(m) {
  var opts = [['بعد ٢٠ دقيقة', 20 * 60e3], ['بعد ساعة', 60 * 60e3], ['بعد ٣ ساعات', 3 * 60 * 60e3], ['بكرة الصبح', 0]];
  var h = sheetHead('فكّرني بالرسالة');
  h += '<div class="sbody"><p class="note">' + E(String(m.body || '').slice(0, 90)) + '</p>';
  for (var i = 0; i < opts.length; i++) h += '<button class="btn ghost" data-rmin="' + i + '" style="width:100%;margin-bottom:8px">' + opts[i][0] + '</button>';
  h += '</div>';
  openSheet(h); bindSheetClose();
  var bs = $('sheet').querySelectorAll('[data-rmin]');
  for (var j = 0; j < bs.length; j++) bs[j].onclick = function () {
    var i = Number(this.getAttribute('data-rmin'));
    var at;
    if (i === 3) { var d2 = new Date(); d2.setDate(d2.getDate() + 1); d2.setHours(9, 0, 0, 0); at = d2.getTime(); }
    else at = Date.now() + opts[i][1];
    var a = remindersGet();
    a.push({ id: m.id, chat: CUR ? CUR.id : 0, name: (CUR && CUR.data && CUR.data.other) ? CUR.data.other.name : '', text: String(m.body || '').slice(0, 120), at: at });
    remindersSave(a);
    closeSheet();
    toast('هفكرك ' + tClock(at));
  };
}
function remDueGet() { try { var a = JSON.parse(localStorage.getItem('kc_reminds_due') || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
function remDueSave(a) { try { localStorage.setItem('kc_reminds_due', JSON.stringify(a)); } catch (e) {} }
function remBannerRender() {
  var a = remDueGet();
  var el = document.getElementById('rembar');
  if (!a.length) { if (el && el.parentNode) el.parentNode.removeChild(el); return; }
  if (!el) { el = document.createElement('div'); el.id = 'rembar'; el.className = 'rembar'; document.body.appendChild(el); }
  var it = a[a.length - 1];
  el.innerHTML = '<div class="rembar-t"><b>تذكير</b><span>' + E((it.name ? it.name + ' — ' : '') + it.text) + '</span></div><button class="rembar-x" aria-label="إغلاق">✕</button>';
  el.querySelector('.rembar-x').onclick = function () { var b = remDueGet(); b.pop(); remDueSave(b); remBannerRender(); };
}
function checkReminds() {
  var a = remindersGet(); if (!a.length) return;
  var now = Date.now(), keep = [];
  for (var i = 0; i < a.length; i++) {
    var it = a[i];
    if (it && it.at <= now) {
      try { var dq = remDueGet(); dq.push({ name: it.name || '', text: it.text || '', at: it.at || now }); if (dq.length > 5) dq = dq.slice(-5); remDueSave(dq); remBannerRender(); } catch (e) {}
      try { toast('تذكير: ' + (it.name ? it.name + ' — ' : '') + it.text); } catch (e) {}
      try { if (window.Notification && Notification.permission === 'granted') new Notification('تذكير', { body: (it.name ? it.name + ': ' : '') + it.text }); } catch (e) {}
    } else keep.push(it);
  }
  if (keep.length !== a.length) remindersSave(keep);
}
setInterval(function () { try { checkReminds(); } catch (e) {} }, 15000);
setTimeout(function () { try { checkReminds(); } catch (e) {} try { remBannerRender(); } catch (e) {} }, 1200);
function replySuggestions(inText) {
  var s = String(inText || ''), out = [];
  var has = function (re) { return re.test(s); };
  if (has(/[?؟]/)) out = ['أيوه', 'لأ', 'سأرى وأرد عليك'];
  else if (has(/شكرا|شكرًا|متشكر|تسلم/)) out = ['العفو', 'تحت أمرك', 'دايمًا'];
  else if (has(/سلام|صباح|مساء|إزيك|ازيك|عامل ايه|ازيكم/)) out = ['أهلاً بيك', 'الحمد لله تمام', 'كيف حالك'];
  else if (has(/ممكن|لو سمحت|ينفع|محتاج/)) out = ['أكيد', 'سأرى وأرد عليك', 'عذرًا، هذا غير ممكن'];
  else out = ['تمام', 'ماشي', 'هرد عليك بعدين'];
  var freq = {}, ids = Object.keys(MSG_MAP || {}), i, m, b;
  for (i = 0; i < ids.length; i++) {
    m = MSG_MAP[ids[i]];
    if (!m || m.sender_id !== ME.id) continue;
    b = String(m.body || '').trim();
    if (!b || b.length > 28 || b.indexOf('http') > -1) continue;
    freq[b] = (freq[b] || 0) + 1;
  }
  var mine = Object.keys(freq).sort(function (a, b2) { return freq[b2] - freq[a]; });
  for (i = 0; i < mine.length && out.length < 4; i++) if (out.indexOf(mine[i]) < 0) out.push(mine[i]);
  return out.slice(0, 4);
}
function replyChipsHide() { var el = $('rchips'); if (el) { el.className = 'rchips hidden'; el.innerHTML = ''; } }
function replyChipsPaint() {
  var bc = ' ' + document.body.className + ' ';
  if (bc.indexOf(' thread ') < 0 && bc.indexOf(' tab-thread ') < 0) { replyChipsHide(); return; }
  var box = $('msgs'); if (!box) { replyChipsHide(); return; }
  var bs = box.querySelectorAll('.bub');
  if (!bs.length) { replyChipsHide(); return; }
  var last = bs[bs.length - 1];
  if (last.className.indexOf('them') < 0) { replyChipsHide(); return; }
  var txt = (last.innerText || '').split('\n')[0] || '';
  var sug = replySuggestions(txt);
  if (!sug.length) { replyChipsHide(); return; }
  var el = $('rchips');
  if (!el) { el = document.createElement('div'); el.id = 'rchips'; el.className = 'rchips'; var cmp = $('cmpBar'); if (cmp && cmp.parentNode) cmp.parentNode.insertBefore(el, cmp); else document.body.appendChild(el); }
  var key = sug.join('|');
  if (el.getAttribute('data-k') === key && el.className.indexOf('hidden') < 0) return;
  var h = '<span class="rcl">رد سريع</span>';
  for (var i = 0; i < sug.length; i++) h += '<button data-rs="' + E(sug[i]) + '">' + E(sug[i]) + '</button>';
  h += '<button class="rcx" aria-label="إغلاق">✕</button>';
  el.innerHTML = h;
  el.setAttribute('data-k', key);
  el.className = 'rchips';
  var btns = el.querySelectorAll('[data-rs]');
  for (var j = 0; j < btns.length; j++) btns[j].onclick = function () {
    var v = this.getAttribute('data-rs');
    var inp = $('msgInput');
    if (inp) { inp.value = v; inp.focus(); try { inp.dispatchEvent(new Event('input', {bubbles: true})); } catch (e) {} }
    replyChipsHide();
  };
  var x = el.querySelector('.rcx');
  if (x) x.onclick = function () { replyChipsHide(); };
}
setInterval(function () { try { replyChipsPaint(); } catch (e) {} }, 1300);
function speakText(txt) {
  var ar = LANG === 'ar';
  var t = String(txt || '').replace(/https?:\/\/\S+/g, ' ').trim();
  if (!t) return;
  try {
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) { toast(ar ? 'جهازك لا يدعم القراءة الصوتية' : 'No speech support'); return; }
    var ss = window.speechSynthesis;
    if (ss.speaking) { ss.cancel(); toast(ar ? 'وقفت القراءة' : 'Stopped'); return; }
    var go = function (voices) {
      var list = voices || ss.getVoices() || [];
      var arv = [];
      for (var i = 0; i < list.length; i++) if (/^ar/i.test(list[i].lang || '')) arv.push(list[i]);
      if (!arv.length) { toast(ar ? 'لا يوجد صوت عربي على جهازك — نزّل صوتًا عربيًا من إعدادات الجهاز' : 'No Arabic voice on this device'); return; }
      var u = new SpeechSynthesisUtterance(t.slice(0, 500));
      u.lang = arv[0].lang || 'ar-EG';
      u.voice = arv[0];
      u.rate = 1;
      ss.cancel(); ss.speak(u);
      toast(ar ? 'بسمعك…' : 'Reading…');
    };
    var vs = ss.getVoices();
    if (vs && vs.length) { go(vs); return; }
    var done = false;
    ss.onvoiceschanged = function () { if (done) return; done = true; go(ss.getVoices()); };
    setTimeout(function () { if (done) return; done = true; go(ss.getVoices()); }, 700);
  } catch (e) { toast(ar ? 'لا أستطيع تشغيل الصوت' : 'Cannot play'); }
}
function apptParse(body) {
  try { var o = JSON.parse(String(body || '').slice(5)); if (!o || !o.at) return null; return o; } catch (e) { return null; }
}
function apptState(id) {
  var st = null, ids = Object.keys(MSG_MAP || {});
  for (var i = 0; i < ids.length; i++) {
    var m = MSG_MAP[ids[i]]; if (!m) continue;
    var b = String(m.body || '');
    if (b === 'apptok:' + id) st = { done: true, by: m.sender_id };
    else if (b === 'apptno:' + id) st = { done: false, cancel: true, by: m.sender_id };
  }
  return st;
}
function apptWhen(ts) {
  var d = new Date(ts), n = new Date();
  var hh = d.getHours(), mm = d.getMinutes(), suf = '';
  if (LANG === 'ar') { suf = hh >= 12 ? ' م' : ' ص'; }
  var h12 = hh % 12; if (!h12) h12 = 12;
  var hm = pad(h12) + ':' + pad(mm) + suf;
  if (LANG === 'ar') hm = arDigits(hm.replace(' م', '').replace(' ص', '')) + suf;
  var day;
  if (d.toDateString() === n.toDateString()) day = LANG === 'ar' ? 'النهاردة' : 'Today';
  else {
    var tm = new Date(n.getTime() + 86400000);
    if (d.toDateString() === tm.toDateString()) day = LANG === 'ar' ? 'بكرة' : 'Tomorrow';
    else day = arDigits(pad(d.getDate()) + '/' + pad(d.getMonth() + 1)) + (LANG === 'ar' ? '' : '');
  }
  return day + ' · ' + hm;
}
function apptHTML(m, mine) {
  var a = apptParse(m.body); if (!a) return null;
  var st = apptState(a.id || m.id);
  var lbl = a.rem === 1440 ? (LANG === 'ar' ? 'قبلها بيوم' : '1 day before') : a.rem === 60 ? (LANG === 'ar' ? 'قبلها بساعة' : '1 hour before') : (LANG === 'ar' ? 'قبلها بربع ساعة' : '15 min before');
  var past = a.at < Date.now();
  var h = '<div class="bub apptbub ' + (mine ? 'me' : 'them') + '" data-mid="' + m.id + '"><div class="apptcard" data-appt="' + E(a.id || m.id) + '">' +
    '<div class="appth"><b>' + E(a.t || (LANG === 'ar' ? 'موعد' : 'Reminder')) + '</b><span>' + E(apptWhen(a.at)) + '</span></div>' +
    '<div class="apptm">' + IC.bell(14) + '<span>' + E(lbl) + '</span></div>';
  if (st && st.done) h += '<div class="apptst ok">✓ ' + E(LANG === 'ar' ? 'تم' : 'Done') + '</div>';
  else if (st && st.cancel) h += '<div class="apptst no">✕ ' + E(LANG === 'ar' ? 'ملغي' : 'Cancelled') + '</div>';
  else if (!past) h += '<div class="apptact"><button data-apptok="' + E(a.id || m.id) + '">' + E(LANG === 'ar' ? 'تم' : 'Done') + '</button><button data-apptno="' + E(a.id || m.id) + '">' + E(LANG === 'ar' ? 'إلغاء' : 'Cancel') + '</button></div>';
  else h += '<div class="apptst late">' + E(LANG === 'ar' ? 'فات الميعاد' : 'Passed') + '</div>';
  h += '</div><span class="mt">' + E(tClock(m.created_at)) + ' ' + tickSVG(m) + '</span></div>';
  return h;
}
function arNum(t) {
  var map = {'٠':'0','١':'1','٢':'2','٣':'3','٤':'4','٥':'5','٦':'6','٧':'7','٨':'8','٩':'9'};
  var out = '';
  for (var i = 0; i < t.length; i++) out += (map[t[i]] || t[i]);
  return Number(out);
}
function parseAppt(text) {
  var s = String(text || '');
  if (!s || s.length > 160) return null;
  var now = new Date(), base = null;
  if (/بعد\s*بكرة|بعد\s*بكره/.test(s)) base = 2;
  else if (/بكرة|بكره/.test(s)) base = 1;
  else if (/النهاردة|النهارده|اليوم/.test(s)) base = 0;
  var wdMap = {'الأحد':0,'الاحد':0,'الاتنين':1,'الاثنين':1,'الثلاثاء':2,'الثلاث':2,'الأربعاء':3,'الاربعاء':3,'الأربع':3,'الاربع':3,'الخميس':4,'الجمعة':5,'السبت':6};
  var wd = null;
  for (var k in wdMap) { if (s.indexOf(k) > -1) { wd = wdMap[k]; break; } }
  if (base === null && wd === null) return null;
  var hh = null, mm = 0, m;
  m = s.match(/الساعة\s*([٠-٩0-9]{1,2})(?:\s*[:٫.]\s*([٠-٩0-9]{1,2}))?/);
  if (m) { hh = arNum(m[1]); if (m[2]) mm = arNum(m[2]); }
  else { m = s.match(/([٠-٩0-9]{1,2})\s*[:٫]\s*([٠-٩0-9]{1,2})/); if (m) { hh = arNum(m[1]); mm = arNum(m[2]); } }
  if (hh === null || isNaN(hh) || hh > 23) return null;
  if (/ونص|ونصف/.test(s)) mm = 30;
  var pm = /بالليل|مساء|بعد الضهر|بعد الظهر|العصر|المغرب|بالعشا|مسا/.test(s);
  var am = /الصبح|صباح|الفجر|بدري/.test(s);
  if (hh <= 12) { if (pm && hh < 12) hh += 12; else if (!pm && !am && hh <= 7) hh += 12; }
  var d = new Date(now.getTime());
  if (wd !== null) {
    var diff = (wd - d.getDay() + 7) % 7;
    d.setDate(d.getDate() + diff);
    if (diff === 0) { var test = new Date(d); test.setHours(hh, mm, 0, 0); if (test.getTime() <= now.getTime()) d.setDate(d.getDate() + 7); }
  } else d.setDate(d.getDate() + base);
  d.setHours(hh, mm, 0, 0);
  if (d.getTime() <= now.getTime() + 60000) return null;
  return { at: d.getTime(), t: s.slice(0, 60) };
}
function apptMakeBind() {
  if (window.__apMkBind) return; window.__apMkBind = 1;
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('[data-mkappt]') : null;
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    var mid = Number(b.getAttribute('data-mkappt'));
    var msg = MSG_MAP[mid];
    if (!msg) return;
    var pre = parseAppt(msg.body);
    if (!pre) { toast(LANG === 'ar' ? 'غير متأكد من الوقت' : 'Not sure about the time'); return; }
    apptSheet(msg, pre);
  }, true);
}
setTimeout(function () { try { apptMakeBind(); } catch (e) {} }, 900);
function apptSheet(m, pre) {
  var ar = LANG === 'ar';
  var d = pre && pre.at ? new Date(pre.at) : new Date(Date.now() + 3600000); d.setSeconds(0, 0);
  var dv = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  var h = sheetHead(ar ? 'موعد جديد' : 'New reminder');
  h += '<div class="sbody">';
  h += '<label class="fl">' + E(ar ? 'العنوان' : 'Title') + '<input id="apTitle" maxlength="60" value="' + E(pre && pre.t ? pre.t : String(m && m.body || '').slice(0, 60)) + '"></label>';
  h += '<label class="fl">' + E(ar ? 'الميعاد' : 'When') + '<input id="apWhen" type="datetime-local" value="' + dv + '"></label>';
  h += '<label class="fl">' + E(ar ? 'تنبيه قبلها' : 'Remind me') + '<select id="apRem"><option value="15">' + E(ar ? '١٥ دقيقة' : '15 minutes') + '</option><option value="60">' + E(ar ? 'ساعة' : '1 hour') + '</option><option value="1440">' + E(ar ? 'يوم' : '1 day') + '</option></select></label>';
  h += '<button class="btn" id="apGo" style="width:100%;margin-top:6px">' + E(ar ? 'ابعت الموعد' : 'Send reminder') + '</button>';
  h += '</div>';
  openSheet(h); bindSheetClose();
  $('apGo').onclick = function () {
    var t = ($('apTitle').value || '').trim();
    var wv = $('apWhen').value;
    if (!t || !wv) { toast(ar ? 'اكتب عنوان ووقت' : 'Title and time needed'); return; }
    var ts = new Date(wv).getTime();
    if (!ts) { toast(ar ? 'الوقت غلط' : 'Bad time'); return; }
    var rem = Number($('apRem').value) || 15;
    var id = 'a' + Date.now().toString(36);
    var body = 'appt:' + JSON.stringify({ id: id, t: t, at: ts, rem: rem });
    closeSheet();
    sendMsg({ body: body }, function () { toast(ar ? 'الموعد اتبعت' : 'Reminder sent'); });
  };
}
function apptClickBind() {
  if (window.__apptBind) return; window.__apptBind = 1;
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('[data-apptok],[data-apptno]') : null;
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    var ok = b.hasAttribute('data-apptok');
    var id = b.getAttribute(ok ? 'data-apptok' : 'data-apptno');
    try {
      var card = b.closest('.apptcard');
      if (card) {
        var act = card.querySelector('.apptact');
        if (act) {
          var st = document.createElement('div');
          st.className = 'apptst ' + (ok ? 'ok' : 'no');
          st.textContent = ok ? (LANG === 'ar' ? '✓ تم' : '✓ Done') : (LANG === 'ar' ? '✕ ملغي' : '✕ Cancelled');
          act.parentNode.replaceChild(st, act);
        }
      }
    } catch (e) {}
    sendMsg({ body: (ok ? 'apptok:' : 'apptno:') + id }, function () { toast(ok ? (LANG === 'ar' ? 'تم' : 'Done') : (LANG === 'ar' ? 'اتلغى' : 'Cancelled')); });
  }, true);
}
setTimeout(function () { try { apptClickBind(); } catch (e) {} }, 900);
function apptSync(id) {
  var card = document.querySelector('#msgs .apptcard[data-appt="' + id + '"]');
  if (!card) return;
  var st = apptState(id);
  var act = card.querySelector('.apptact');
  if (!act) return;
  if (!st || (!st.done && !st.cancel)) return;
  var el = document.createElement('div');
  el.className = 'apptst ' + (st.done ? 'ok' : 'no');
  el.textContent = st.done ? (LANG === 'ar' ? '✓ تم' : '✓ Done') : (LANG === 'ar' ? '✕ ملغي' : '✕ Cancelled');
  act.parentNode.replaceChild(el, act);
}
function apptWatch() {
  var ids = Object.keys(MSG_MAP || {}), now = Date.now();
  var seen = {};
  try { seen = JSON.parse(localStorage.getItem('kc_appt_seen') || '{}'); } catch (e) { seen = {}; }
  var changed = false;
  for (var i = 0; i < ids.length; i++) {
    var m = MSG_MAP[ids[i]]; if (!m) continue;
    var a = apptParse(m.body); if (!a) continue;
    var key = String(a.id || m.id);
    try { apptSync(key); } catch (e) {}
    var st = apptState(key);
    if (st && (st.done || st.cancel)) continue;
    var lead = (a.rem || 15) * 60000;
    if (a.at - now > lead || a.at < now - 5 * 60000) continue;
    if (seen[key]) continue;
    seen[key] = 1; changed = true;
    try {
      var dq = remDueGet();
      dq.push({ name: (LANG === 'ar' ? 'موعد' : 'Reminder'), text: (a.t || '') + ' — ' + apptWhen(a.at), at: a.at });
      if (dq.length > 5) dq = dq.slice(-5);
      remDueSave(dq); remBannerRender();
    } catch (e) {}
    try { if (window.Notification && Notification.permission === 'granted') new Notification(LANG === 'ar' ? 'موعد قريب' : 'Upcoming', { body: (a.t || '') + ' — ' + apptWhen(a.at) }); } catch (e) {}
  }
  if (changed) { try { localStorage.setItem('kc_appt_seen', JSON.stringify(seen)); } catch (e) {} }
}
setInterval(function () { try { apptWatch(); } catch (e) {} }, 20000);
function msgMenu(id) {
  if (!id || id < 0) return;
  var m = MSG_MAP[id]; if (!m) return;
  var mine = m.sender_id === ME.id;
  var h = sheetHead(t('menu.message'));
  h += '<div class="emrow">';
  for (var q = 0; q < QUICK_EMOJI.length; q++) h += '<button data-em="' + QUICK_EMOJI[q] + '">' + QUICK_EMOJI[q] + '</button>';
  h += '</div>';
  h += '<div class="shlist">';
  h += '<button data-a="reply">' + IC.chat(20) + '<span>' + E(t('menu.reply')) + '</span></button>';
  if (CUR && CUR.type === 'group' && !mine) h += '<button data-a="preply">' + IC.lock(20) + '<span>' + E(LANG === 'ar' ? 'الرد بشكل خاص' : 'Reply privately') + '</span></button>';
  h += '<button data-a="forward">' + IC.send(20) + '<span>' + E(t('menu.forward')) + '</span></button>';
  h += '<button data-a="star">' + IC.heart(20) + '<span>' + E(t('menu.star')) + '</span></button>';
  if (m.body) h += '<button data-a="remind">' + IC.clock(20) + '<span>فكّرني بالرسالة</span></button>';
  if (m.body && !m.media_kind) h += '<button data-a="appt">' + IC.bell(20) + '<span>موعد</span></button>';
  if (m.body && !m.media_kind) h += '<button data-a="speak">' + IC.play(20) + '<span>اسمعها بصوت</span></button>';
  if (CUR) h += '<button data-a="pin">' + IC.clock(20) + '<span>' + E(t('msg.pin')) + '</span></button>';
  if (m.body) h += '<button data-a="copy">' + IC.copy(20) + '<span>' + E(t('profile.copy')) + '</span></button>';
  if (m.body && !m.media_kind) h += '<button data-a="tr">' + IC.lang(20) + '<span>' + E(LANG === 'ar' ? 'ترجمة' : 'Translate') + '</span></button>';
  if (mine && m.body && !m.deleted_for_all && !m.media_kind) h += '<button data-a="edit">' + IC.pencil(20) + '<span>' + E(t('menu.edit')) + '</span></button>';
  h += '<button data-a="me">' + IC.trash(20) + '<span>' + E(t('menu.deleteMe')) + '</span></button>';
  if (m.media_kind === 'photo' && m.media_id) h += '<button data-a="mkstk">' + IC.sticker(20) + '<span>' + E(LANG === 'ar' ? 'إضافة كملصق' : 'Add as sticker') + '</span></button>';
  if (mine && !m.deleted_for_all) h += '<button data-a="all" class="danger">' + IC.trash(20) + '<span>' + E(t('menu.deleteAll')) + '</span></button>';
  h += '<p class="note" style="padding:12px 18px 6px">' + E(t('menu.delNote')) + '</p>';
  if (!mine) h += '<button data-a="report" class="danger">' + IC.close(20) + '<span>' + E(t('menu.report')) + '</span></button>';
  h += '</div>';
  openSheet(h); bindSheetClose();
  var ems = $('sheet').querySelectorAll('[data-em]');
  for (var e2 = 0; e2 < ems.length; e2++) {
    ems[e2].onclick = function () {
      var em = this.getAttribute('data-em');
      closeSheet();
      api('/api/msg-act', { action: 'react', id: id, scope: CUR && CUR.type === 'group' ? 'group' : 'chat', emoji: em }).then(function (r) {
        if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
        m.reactions = r.d.reactions || [];
        repaintMsgs();
      });
    };
  }
  var bs = $('sheet').querySelectorAll('[data-a]');
  for (var i = 0; i < bs.length; i++) {
    bs[i].onclick = function () {
      var a = this.getAttribute('data-a');
      closeSheet();
      if (a === 'reply') { setReply(m); return; }
      if (a === 'preply') { privateReply(m); return; }
      if (a === 'forward') { forwardSheet(m); return; }
      if (a === 'star' || a === 'unstar') {
        api('/api/msg-act', { action: a, id: id }).then(function (r) {
          if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
          toast(r.d.starred ? t('menu.star') : t('menu.unstar'));
        });
        return;
      }
      if (a === 'pin' || a === 'unpin') {
        var isG = !!(CUR && CUR.type === 'group');
        var preq = isG
          ? api('/api/groups', { action: a, id: CUR.id, message_id: id })
          : api('/api/msg-act', { action: a, id: id });
        preq.then(function (r) {
          if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
          toast(a === 'pin' ? (LANG === 'ar' ? 'تم تثبيت الرسالة' : 'Message pinned') : (LANG === 'ar' ? 'تم إلغاء التثبيت' : 'Message unpinned'));
          if (isG) refreshGroupPin(); else loadPin(CUR.id);
        });
        return;
      }
      if (a === 'remind') { setTimeout(function () { remindSheet(m); }, 220); return; }
      if (a === 'appt') { setTimeout(function () { apptSheet(m); }, 220); return; }
      if (a === 'speak') { setTimeout(function () { speakText(m.body); }, 220); return; }
      if (a === 'copy') {
        try { navigator.clipboard.writeText(m.body); toast(t('profile.copied')); } catch (e) { toast(t('common.error')); }
        return;
      }
      if (a === 'tr') { translateMsg(m); return; }
      if (a === 'mkstk') {
        api('/api/psticker', { action: 'from', media_id: Number(m.media_id) }).then(function (r) {
          if (!r.ok) { toast((r.d && r.d.message) || (LANG === 'ar' ? 'تعذّرت الإضافة' : 'Could not add')); return; }
          toast(r.d && r.d.dup ? (LANG === 'ar' ? 'الملصق موجود بالفعل في ملصقاتك' : 'Already in your stickers') : (LANG === 'ar' ? 'تمت إضافة الملصق إلى ملصقاتك' : 'Added to your stickers'));
          loadPersonal(true).then(function () { STK.pack = 'mine'; });
        });
        return;
      }
      if (a === 'edit') { editSheet(m); return; }
      if (a === 'report') {
        reportSheet('chat', id, (LANG === 'ar' ? 'رسالة من ' : 'Message from ') + ((m.sender_name) || (LANG === 'ar' ? 'الشخص ده' : 'this person')));
        return;
      }
      api('/api/msg-del', { id: id, scope: CUR && CUR.type === 'group' ? 'group' : 'chat', for: a === 'all' ? 'all' : 'me' }, unlockedTok()).then(function (r) {
        if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
        if (a === 'all') { m.deleted_for_all = 1; m.body = ''; m.media_id = null; m.media_kind = null; m.poll_id = null; }
        else { delete MSG_MAP[id]; }
        repaintMsgs();
      });
    };
  }
}

function editSheet(m) {
  var h = sheetHead(t('menu.edit'));
  h += '<div class="sbody"><textarea id="edT" maxlength="4000" rows="4" style="width:100%">' + E(m.body || '') + '</textarea>' +
    '<button class="btn" id="edGo">' + E(t('menu.editSave')) + '</button></div>';
  openSheet(h); bindSheetClose();
  $('edGo').onclick = function () {
    var v = ($('edT').value || '').replace(/\s+$/, '');
    if (!v.trim()) return;
    api('/api/msg-act', { action: 'edit', id: m.id, scope: CUR && CUR.type === 'group' ? 'group' : 'chat', text: v }).then(function (r) {
      if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
      m.body = r.d.body; if (r.d.edited_at) m.edited_at = r.d.edited_at; closeSheet(); repaintMsgs();
    });
  };
}

function forwardSheet(m) {
  var h = sheetHead(t('menu.forwardTo'));
  h += '<div class="sbody">';
  for (var i = 0; i < CHATS.length; i++) {
    var c = CHATS[i];
    h += '<div class="pickrow"><div class="mid"><b>' + E(c.name || c.username) + '</b></div>' +
      '<button class="mini" data-fw="' + c.id + '">' + E(t('menu.forward')) + '</button></div>';
  }
  h += '</div>';
  openSheet(h); bindSheetClose();
  var bs = $('sheet').querySelectorAll('[data-fw]');
  for (var j = 0; j < bs.length; j++) {
    bs[j].onclick = function () {
      var to = Number(this.getAttribute('data-fw'));
      closeSheet();
      api('/api/msg-act', { action: 'forward', id: m.id, to: to, scope: CUR && CUR.type === 'group' ? 'group' : 'chat' }).then(function (r) {
        if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
        toast(t('menu.forward'));
      });
    };
  }
}

function summarySheet() {
  if (!CUR) return;
  var h = sheetHead('ملخص ما فاتك');
  h += '<div class="sbody" id="sumBox"><p class="note">جارٍ تجهيز الملخص…</p></div>';
  openSheet(h); bindSheetClose();
  var scope = CUR.type === 'group' ? 'group' : 'chat';
  api('/api/summary?id=' + CUR.id + '&scope=' + scope).then(function (r) {
    var box = $('sumBox'); if (!box) return;
    if (!r.ok) { box.innerHTML = '<p class="note">' + E((r.d && r.d.message) || 'تعذّر تجهيز الملخص الآن.') + '</p>'; return; }
    var d = r.d || {};
    if (d.disabled) {
      box.innerHTML = '<p class="note">' + E(d.message || 'الملخص متوقف.') + '</p>' +
        '<button class="btn" id="sumGo">تشغيل من الإعدادات</button>';
      var gb = $('sumGo');
      if (gb) gb.onclick = function () { closeSheet(); setTimeout(function () { openSettings('summary'); }, 220); };
      return;
    }
    if (d.empty || d.error || d.capped) {
      box.innerHTML = '<p class="note">' + E(d.message || 'تعذّر تجهيز الملخص الآن.') + '</p>';
      return;
    }
    var lines = String(d.summary || '').split(/\n+/).map(function (x) {
      return x.replace(/^[\-\*•\d\.\)\s]+/, '').trim();
    }).filter(Boolean);
    var out = '<div class="sumcard">';
    for (var i = 0; i < lines.length; i++) {
      out += '<div class="sumli"><span class="sumd">' + (i + 1) + '</span><p>' + E(lines[i]) + '</p></div>';
    }
    out += '</div><p class="note">ملخص تلقائي بالذكاء الاصطناعي، يقرأ نص آخر ' + E(String(d.count || 0)) + ' رسالة في هذه المحادثة ليعمله. قد توجد أخطاء، فراجع الرسائل نفسها عند الحاجة. يمكنك إيقافه من الإعدادات.</p>';
    box.innerHTML = out;
  });
}

function starredList() {
  var h = sheetHead(t('menu.starred'));
  h += '<div class="sbody"><div id="stList" class="hint">Loading…</div></div>';
  openSheet(h); bindSheetClose();
  api('/api/msg-act').then(function (r) {
    var box = $('stList'); if (!box) return;
    var rs = (r.d && r.d.starred) || [];
    if (!rs.length) { box.innerHTML = E(t('menu.noStarred')); return; }
    var out = '';
    for (var i = 0; i < rs.length; i++) {
      var x = rs[i];
      out += '<div class="cpost" style="margin:8px 0" data-st="' + x.chat_id + '"><p style="font-size:13px">' + E(replyPreview(x) || 'Message') + '</p>' +
        '<div class="cmeta"><span>' + E(x.other_name || x.other_username || '') + '</span><span>·</span><span>' + E(ago(x.created_at)) + '</span></div></div>';
    }
    box.innerHTML = out;
    var rows = box.querySelectorAll('[data-st]');
    for (var j = 0; j < rows.length; j++) {
      rows[j].onclick = function () { closeSheet(); openChat(Number(this.getAttribute('data-st'))); };
    }
  });
}

/* ---------- chat menu ---------- */
function openFloat(html) {
  closeFloat();
  var bg = document.createElement('div');
  bg.id = 'ciBg'; bg.className = 'cifloat-bg'; bg.onclick = closeFloat;
  var d = document.createElement('div');
  d.id = 'ciFloat'; d.className = 'cifloat'; d.innerHTML = html;
  document.body.appendChild(bg); document.body.appendChild(d);
  layerPush('cimenu');
}
function closeFloat() {
  var d = document.getElementById('ciFloat'); if (d) d.remove();
  var b = document.getElementById('ciBg'); if (b) b.remove();
  syncOverlays();
}
function chatInfo() {
  if (!CUR) return;
  if (CUR.type === 'group') { groupInfo(); return; }
  var d = CUR.data || {}, o = d.other || {}, ar = LANG === 'ar';
  function row(a, ico, label, extra) {
    return '<button class="cirow" data-ci="' + a + '"><span class="cri">' + ico + '</span><span class="crl">' + E(label) + '</span>' +
      (extra ? '<span class="crx">' + extra + '</span>' : '') + '</button>';
  }
  var h = '<div class="gsheet"><div class="ghead2">' + avHTML(o.name, o.username, o.avatar_id, 'sm') +
    '<div class="ginfo"><b>' + E(o.name || '') + V(o) + '</b><small dir="ltr">@' + E(o.username || '') + '</small>' + founderTag(o) + '</div>' +
    '<button class="gx" id="ciClose">' + IC.close(18) + '</button></div>';
  h += '<div class="gquick">' +
    '<button class="gq" data-ci="call"><span class="gqi">' + IC.phone(19) + '</span><span>' + E(ar ? 'مكالمة صوتية' : 'Voice') + '</span></button>' +
    '<button class="gq" data-ci="video"><span class="gqi">' + IC.image(19) + '</span><span>' + E(ar ? 'مكالمة فيديو' : 'Video') + '</span></button>' +
    '<button class="gq" data-ci="search"><span class="gqi">' + IC.search(19) + '</span><span>' + E(ar ? 'بحث' : 'Search') + '</span></button>' +
    '<button class="gq" data-ci="profile"><span class="gqi">' + IC.user(19) + '</span><span>' + E(ar ? 'الملف الشخصي' : 'Profile') + '</span></button></div>';
  h += '<div class="cimed"><div class="cirh"><span>' + E(ar ? 'الوسائط والملفات' : 'Media and files') + '</span><span class="cin" id="ciMediaN"></span></div>' +
    '<div class="cithumbs" id="ciThumbs"></div></div>';
  h += '<div class="gset">' +
    row('fav', IC.heart(19), (CUR.data && CUR.data.fav) ? (ar ? 'إزالة من المفضلة' : 'Remove from favourites') : (ar ? 'إضافة إلى المفضلة' : 'Add to favourites'), '') +
    row('starred', IC.heart(19), ar ? 'الرسائل المميزة بنجمة' : 'Starred messages') +
    row('vanish', IC.clock(19), ar ? 'اختفاء الرسائل' : 'Disappearing messages', E(vanishLabel(d.vanish_secs))) +
    row('mute', IC.bellOff(19), isMuted(d) ? (ar ? 'إلغاء كتم الإشعارات' : 'Unmute notifications') : (ar ? 'كتم الإشعارات' : 'Mute notifications'), isMuted(d) ? E(muteLabel(d.mute_until)) : '') +
    row('lock', IC.lock(19), ar ? 'قفل المحادثة' : 'Chat lock', '') +
    row('hide', IC.moon(19), d.hidden ? (ar ? 'إظهار في القائمة' : 'Show in list') : (ar ? 'إخفاء من القائمة' : 'Hide from list'), '') +
    row('block', IC.close(19), d.blocked ? (ar ? 'إلغاء الحظر' : 'Unblock') : (ar ? 'حظر' : 'Block'), '') +
    row('clear', IC.trash(19), ar ? 'حذف النسخة المحفوظة على هذا الجهاز' : 'Clear the copy saved on this device', '') +
    '</div>';
  h += '<div class="cinote">' + E(ar
    ? 'رسائلك محفوظة على خوادم التطبيق حتى تعود لك على أي جهاز، وتنتقل عبر اتصال مشفّر HTTPS.'
    : 'Your messages are stored on the app servers so they return on any device, and travel over HTTPS.') + '</div></div>';
  openFloat(h);
  var c = $('ciClose'); if (c) c.onclick = closeFloat;
  api('/api/chat?id=' + CUR.id + '&media=1', undefined, unlockedTok()).then(function (r) {
    if (!r.ok || !r.d) return;
    var n = $('ciMediaN'); if (n) n.textContent = String(r.d.media_count || 0);
    var t = $('ciThumbs'); if (!t) return;
    var list = r.d.media || [], hh = '';
    for (var i = list.length - 1; i >= 0 && i > list.length - 8; i--) {
      var m = list[i];
      if (m.media_kind === 'photo') hh += '<img class="cithumb" src="' + photoURL(m.media_id) + '" alt="" loading="lazy">';
      else if (m.media_kind === 'file') {
        var mfn = m.media_name || 'ملف';
        var mex = (mfn.split('.').pop() || '').toUpperCase().slice(0, 4);
        var dcls = (mex === 'DOC' || mex === 'DOCX') ? ' doc-doc' : '';
        hh += '<a class="cithumb doc' + dcls + '" title="' + E(mfn) + '" href="/api/photo?id=' + m.media_id + '&n=' + encodeURIComponent(mfn) + '" download><b>' + E(mex) + '</b><span>' + E(sizeLabel(m.media_bytes)) + '</span></a>';
      }
      else hh += '<span class="cithumb file">' + IC.image(18) + '</span>';
    }
    t.innerHTML = hh || '<span class="cinote" style="padding:0">' + E(LANG === 'ar' ? 'لا توجد وسائط بعد' : 'No media yet') + '</span>';
  });
  var cf0 = document.getElementById('ciFloat');
  var bs = cf0 ? cf0.querySelectorAll('[data-ci]') : [];
  for (var j = 0; j < bs.length; j++) {
    bs[j].onclick = function () {
      var a = this.getAttribute('data-ci');
      if (a === 'profile') { closeFloat(); openUser(o.username); return; }
      if (a === 'call' || a === 'video') { closeFloat(); startCall(o.id, a === 'video' ? 'video' : 'audio', o.name); return; }
      if (a === 'fav') {
        var want = !(CUR.data && CUR.data.fav);
        savePref('fav', { fav: want }).then(function (r2) {
          if (!r2.ok) { toast((r2.d && r2.d.message) || t('common.error')); return; }
          CUR.data.fav = want ? 1 : 0;
          toast(want ? 'أُضيفت إلى المفضلة' : 'أُزيلت من المفضلة');
          loadChats();
        });
        closeFloat();
        return;
      }
      if (a === 'search') { closeFloat(); show('s-search', true); var q = $('qPeople'); if (q) setTimeout(function () { q.focus(); }, 200); return; }
      if (a === 'starred') { closeFloat(); starredList(); return; }
      if (a === 'vanish') { closeFloat(); vanishSheet(); return; }
      if (a === 'mute') { closeFloat(); setTimeout(muteSheet, 220); return; }
      if (a === 'lock') { closeFloat(); pinSheet(); return; }
      if (a === 'hide') {
        api('/api/chat-pref', { action: d.hidden ? 'unhide' : 'hide', chat_id: CUR.id }, unlockedTok()).then(function (r) {
          if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
          closeFloat(); toast(r.d.hidden ? t('menu.hide') : t('profile.showHidden'));
          show('s-chats'); loadChats();
        });
        return;
      }
      if (a === 'block') { closeFloat(); setBlock(o.id, !d.blocked); return; }
      if (a === 'clear') {
        try { localStorage.removeItem('kc_th_' + CUR.id); } catch (e) {}
        closeFloat(); toast(LANG === 'ar' ? 'تم حذف النسخة المحفوظة على الجهاز' : 'Device copy cleared');
        return;
      }
    };
  }
}
function exportChat() {
  if (!CUR || !CUR.data || !CUR.data.other) return;
  var nm = CUR.data.other.name || 'محادثة';
  api('/api/chat?id=' + CUR.id).then(function (r) {
    var msgs = (r && r.d && (r.d.messages || r.d.msgs)) || (r && (r.messages || r.msgs)) || [];
    var lines = ['محادثة مع ' + nm, 'اتصدّرت من التطبيق', ''];
    for (var i = 0; i < msgs.length; i++) {
      var m = msgs[i];
      var who = m.sender_id === (ME && ME.id) ? 'أنا' : nm;
      var b = String(m.body || '');
      if (m.deleted_for_all) b = '(رسالة محذوفة)';
      else if (b.indexOf('tamin:') === 0) b = taminPreview(b);
      else if (b.indexOf('loc:') === 0) b = 'موقع تقريبي';
      else if (!b && m.media_kind) b = '[' + (m.media_kind === 'photo' ? 'صورة' : (m.media_kind === 'voice' ? 'رسالة صوتية' : (m.media_kind === 'file' ? 'ملف' : 'مرفق'))) + ']';
      lines.push(tClock(m.created_at) + ' — ' + who + ': ' + b);
    }
    var txt = lines.join('\n');
    var h = sheetHead('تصدير المحادثة');
    h += '<div class="sbody"><p class="note">هذا نص المحادثة كما سيظهر في الملف.</p>' +
      '<textarea readonly style="width:100%;height:33vh;direction:rtl;font-size:13px;line-height:1.7">' + E(txt) + '</textarea>' +
      '<button class="btn" id="expGo" style="width:100%;margin-top:10px">تنزيل الملف</button></div>';
    openSheet(h); bindSheetClose();
    var g = $('expGo');
    if (g) g.onclick = function () {
      try {
        var blob = new Blob([txt], { type: 'text/plain;charset=utf-8' });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'محادثة-' + nm + '.txt';
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
        toast('اتنزل الملف');
      } catch (e) { toast('لا أستطيع تنزيل الملف هنا'); }
    };
  });
}
function chatMenu() {
  if (!CUR || !CUR.data) return;
  if (CUR.type === 'group') { groupInfo(); return; }
  var d = CUR.data;
  var h = sheetHead(d.other.name);
  h += '<div class="hint" style="padding:0 18px 10px">' + unameHTML(d.other.username) + '</div>';
  h += '<div class="shlist">';
  h += '<button data-a="profile">' + IC.user(20) + '<span>' + E(t('menu.profile')) + '</span></button>';
  h += '<button data-a="theme">' + F('<circle cx="12" cy="12" r="9"/>', 20) + '<span>' + E(t('menu.color')) + '</span></button>';
  h += '<button data-a="wall">' + IC.image(20) + '<span>' + E(t('menu.wall')) + '</span></button>';
  h += '<button data-a="fx">' + F('<path d="M12 21.6c3.4-3.3 6.6-6.6 6.6-10.1a6.6 6.6 0 1 0-13.2 0c0 3.5 3.2 6.8 6.6 10.1Z" opacity=".55"/><path d="M12 2.6a6.6 6.6 0 0 1 6.6 6.6c0 3.5-3.2 6.8-6.6 10.1V2.6Z"/>', 20) + '<span>' + E((LANG === 'ar' ? 'مؤثرات المحادثة' : 'Chat effects') + ' · ' + fxName(d.fx)) + '</span></button>';
  h += '<button data-a="vanish">' + IC.clock(20) + '<span>' + E(t('menu.vanish')) + ' · ' + E(vanishLabel(d.vanish_secs)) + '</span></button>';
  h += '<button data-a="mute">' + (isMuted(d) ? IC.bell(20) : IC.bellOff(20)) + '<span>' + E(isMuted(d) ? (LANG === 'ar' ? 'إلغاء كتم الإشعارات' : 'Unmute notifications') : (LANG === 'ar' ? 'كتم الإشعارات' : 'Mute notifications')) + '</span></button>';
  h += '<button data-a="summary">' + IC.sparkle(20) + '<span>ملخص ما فاتك</span></button>';
  h += '<button data-a="pin">' + IC.lock(20) + '<span>' + E(t('menu.pin')) + '</span></button>';
  h += '<button data-a="export">' + F('<path d="M12 3v11m0 0 4-4m-4 4-4-4"/><path d="M5 17.5V19a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-1.5"/>', 20) + '<span>تصدير المحادثة</span></button>';
  h += '<button data-a="hide">' + F('<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Zm9.5-3.4a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8Z"/>', 20) + '<span>' + E(d.hidden ? t('profile.showHidden') : t('menu.hide')) + '</span></button>';
  h += '<button data-a="block" class="danger">' + IC.close(20) + '<span>' + E(d.blocked ? t('menu.unblock') : t('menu.block')) + '</span></button>';
  h += '</div>';
  openSheet(h); bindSheetClose();
  var bs = $('sheet').querySelectorAll('[data-a]');
  for (var i = 0; i < bs.length; i++) {
    bs[i].onclick = function () {
      var a = this.getAttribute('data-a');
      closeSheet();
      if (a === 'profile') openUser(d.other.username);
      if (a === 'theme') themeSheet();
      if (a === 'wall') wallSheet();
      if (a === 'fx') fxSheet();
      if (a === 'vanish') vanishSheet();
      if (a === 'mute') setTimeout(muteSheet, 220);
      if (a === 'summary') setTimeout(summarySheet, 220);
      if (a === 'pin') pinSheet();
      if (a === 'export') setTimeout(exportChat, 220);
      if (a === 'hide') {
        api('/api/chat-pref', { action: d.hidden ? 'unhide' : 'hide', chat_id: CUR.id }, unlockedTok()).then(function (r) {
          if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
          toast(r.d.hidden ? t('menu.hide') : t('profile.showHidden'));
          show('s-chats'); loadChats();
        });
      }
      if (a === 'block') setBlock(d.other.id, !d.blocked);
    };
  }
}
function paintVanish(vs) {
  var vbar = $('vanishBar');
  if (!vbar) return;
  if (vs) {
    vbar.className = 'schedbar vbar';
    vbar.innerHTML = IC.clock(14) + '<span>' + E('الرسائل المؤقتة مفعّلة · تختفي بعد ' + vanishShort(vs)) + '</span>';
  } else vbar.className = 'schedbar hidden';
}
function vanishShort(s) {
  if (s === 60) return 'دقيقة';
  if (s === 3600) return 'ساعة';
  if (s === 86400) return 'يوم';
  if (s === 604800) return 'أسبوع';
  return 'مدة';
}
function vanishLabel(s) {
  if (!s) return t('menu.off');
  if (s === 60) return t('menu.minute');
  if (s === 3600) return t('menu.hour');
  if (s === 86400) return t('menu.day');
  return t('menu.week');
}
function vanishSheet() {
  var cur = (CUR.data && CUR.data.vanish_secs) || 0;
  var opts = [[0, t('menu.off')], [60, t('menu.minute')], [3600, t('menu.hour')], [86400, t('menu.day')], [604800, t('menu.week')]];
  var h = sheetHead(t('menu.vanish'));
  h += '<div class="shlist">';
  for (var i = 0; i < opts.length; i++) {
    h += '<button data-v="' + opts[i][0] + '">' + (cur === opts[i][0] ? IC.chat(18) : '<span style="width:18px;display:inline-block"></span>') + '<span>' + E(opts[i][1]) + '</span></button>';
  }
  h += '</div>';
  openSheet(h); bindSheetClose();
  var bs = $('sheet').querySelectorAll('[data-v]');
  for (var j = 0; j < bs.length; j++) {
    bs[j].onclick = function () {
      var secs = Number(this.getAttribute('data-v'));
      api('/api/chat-pref', { action: 'vanish', chat_id: CUR.id, secs: secs }, unlockedTok()).then(function (r) {
        if (r.ok) { CUR.data.vanish_secs = secs; paintVanish(secs); toast(vanishLabel(secs)); }
        closeSheet();
      });
    };
  }
}
function themeSheet() {
  var h = sheetHead(t('menu.color'));
  h += '<div class="swatches">';
  for (var i = 0; i < THEME_KEYS.length; i++) {
    h += '<button data-th="' + THEME_KEYS[i][0] + '" style="background:' + THEME_KEYS[i][1] + '"></button>';
  }
  h += '</div>';
  openSheet(h); bindSheetClose();
  var bs = $('sheet').querySelectorAll('[data-th]');
  for (var j = 0; j < bs.length; j++) {
    bs[j].onclick = function () {
      var th = this.getAttribute('data-th');
      api('/api/chat-pref', { action: 'theme', chat_id: CUR.id, theme: th }, unlockedTok()).then(function (r) {
        if (r.ok) { CUR.data.theme = th; paintTheme(th, CUR.data.wall); }
        closeSheet();
      });
    };
  }
}
function wallSheet() {
  var ar = LANG === 'ar';
  var h = sheetHead(t('menu.wall'));
  var cur = (CUR.data && CUR.data.wall) || '';
  var grid = function (keys) {
    var out = '<div class="walls">';
    for (var i = 0; i < keys.length; i++) {
      out += '<button data-wl="' + keys[i] + '" class="' + (cur === keys[i] ? 'on' : '') + '" style="background:' + WALLS[keys[i]] + '"></button>';
    }
    return out + '</div>';
  };
  h += '<div class="wgroup"><b>' + E(ar ? 'الأساسية' : 'Basic') + '</b>';
  var base = [];
  for (var i = 0; i < WALL_KEYS.length; i++) base.push(WALL_KEYS[i][0]);
  h += grid(base) + '</div>';
  for (var p = 0; p < WALL_PACKS.length; p++) {
    h += '<div class="wgroup"><b>' + E(ar ? WALL_PACKS[p].t[1] : WALL_PACKS[p].t[0]) + '</b>' + grid(WALL_PACKS[p].keys) + '</div>';
  }
  openSheet(h); bindSheetClose();
  var bs = $('sheet').querySelectorAll('[data-wl]');
  for (var j = 0; j < bs.length; j++) {
    bs[j].onclick = function () {
      var w = this.getAttribute('data-wl');
      savePref('wall', { wall: w }).then(function (r) {
        if (r.ok) { CUR.data.wall = w; paintTheme(CUR.data.theme, w); }
        closeSheet();
      });
    };
  }
}


/* ---------- خلفية التطبيق والرسومات ---------- */
var APP_BG = { bg: '', pat: '' };
var APP_BG_CSS = {
  aurora: 'linear-gradient(160deg,#0f172a,#1e293b 40%,#312e81)',
  sunset: 'linear-gradient(160deg,#fff1e6,#ffe0d1 45%,#ffd0e0)',
  ocean: 'linear-gradient(160deg,#e8f6ff,#d6ecff 50%,#cfe4ff)',
  forest: 'linear-gradient(160deg,#eef7ef,#dcf0e1 50%,#cfe9d6)',
  rose: 'linear-gradient(160deg,#fff2f7,#ffe6ef 50%,#ffe0ea)',
  mono: 'linear-gradient(160deg,#f7f8fa,#eceef2)',
  sand: 'linear-gradient(160deg,#fdf6ec,#f6e9d6)',
  lavender: 'linear-gradient(160deg,#f7f3ff,#ece4ff)',
  mint: 'linear-gradient(160deg,#eefbf5,#ddf6ea)',
  night: 'linear-gradient(160deg,#0b1020,#111827 50%,#0b1020)',
  candy: 'linear-gradient(160deg,#fff0f6,#eef0ff 55%,#e6f7ff)',
  steel: 'linear-gradient(160deg,#eef1f5,#dfe4ea)'
};
var APP_PAT_CSS = {
  dots: 'radial-gradient(circle at 50% 50%, rgba(17,24,39,.10) 0 1.6px, transparent 2px) 0 0/24px 24px',
  grid: 'repeating-linear-gradient(0deg, rgba(17,24,39,.07) 0 1px, transparent 1px 26px), repeating-linear-gradient(90deg, rgba(17,24,39,.07) 0 1px, transparent 1px 26px)',
  lines: 'repeating-linear-gradient(45deg, rgba(17,24,39,.06) 0 6px, transparent 6px 16px)',
  waves: 'radial-gradient(circle at 0 100%, transparent 18px, rgba(17,24,39,.05) 19px 20px, transparent 21px) 0 0/40px 40px',
  hearts: 'radial-gradient(circle at 50% 40%, rgba(244,63,94,.16) 0 6px, transparent 7px) 0 0/44px 44px',
  stars: 'radial-gradient(circle at 30% 30%, rgba(245,158,11,.20) 0 3px, transparent 4px) 0 0/52px 52px'
};
function applyAppBg(bg, pat) {
  APP_BG.bg = bg || ''; APP_BG.pat = pat || '';
  var img = (APP_PAT_CSS[pat] ? APP_PAT_CSS[pat] + ', ' : '') + (APP_BG_CSS[bg] || 'none');
  if (bg || pat) {
    if (document.body.classList.contains('dark')) img = 'linear-gradient(rgba(8,11,20,.9),rgba(9,12,21,.94)),' + img;
    document.body.style.background = img + ' var(--bg) fixed';
  } else {
    document.body.style.background = '';
  }
  document.body.classList.toggle('appbg', !!(bg || pat));
  document.body.setAttribute('data-appbg', bg || '');
}
function loadAppBg() {
  api('/api/appbg').then(function (r) {
    if (r.ok && r.d) applyAppBg(r.d.bg, r.d.pat);
  }).catch(function () {});
}
function appBgSheet() {
  var ar = LANG === 'ar';
  var h = sheetHead(ar ? 'خلفية التطبيق' : 'App background');
  h += '<div class="sbody">';
  h += '<p class="note">' + E(ar ? 'تنطبق على كل شاشات التطبيق، وتُحفظ في حسابك.' : 'Applies to every screen and is saved to your account.') + '</p>';
  h += '<div class="wgroup"><b>' + E(ar ? 'ألوان' : 'Colours') + '</b><div class="walls">';
  h += '<button data-ab="" class="' + (APP_BG.bg === '' ? 'on' : '') + '" style="background:#fff"></button>';
  var keys = Object.keys(APP_BG_CSS);
  for (var i = 0; i < keys.length; i++) {
    h += '<button data-ab="' + keys[i] + '" class="' + (APP_BG.bg === keys[i] ? 'on' : '') + '" style="background:' + APP_BG_CSS[keys[i]] + '"></button>';
  }
  h += '</div></div>';
  h += '<div class="wgroup"><b>' + E(ar ? 'رسومات' : 'Graphics') + '</b><div class="walls">';
  h += '<button data-ap="" class="' + (APP_BG.pat === '' ? 'on' : '') + '" style="background:#fff"></button>';
  var pk = Object.keys(APP_PAT_CSS);
  for (var j = 0; j < pk.length; j++) {
    h += '<button data-ap="' + pk[j] + '" class="' + (APP_BG.pat === pk[j] ? 'on' : '') + '" style="background:' + APP_PAT_CSS[pk[j]] + ', #fff"></button>';
  }
  h += '</div></div></div>';
  openSheet(h); bindSheetClose();
  var save = function () {
    api('/api/appbg', { bg: APP_BG.bg, pat: APP_BG.pat }).then(function (r) {
      if (!r.ok) { toast((r.d && r.d.message) || 'تعذّر الحفظ'); return; }
      applyAppBg(APP_BG.bg, APP_BG.pat);
    });
  };
  var bs = $('sheet').querySelectorAll('[data-ab]');
  for (var k = 0; k < bs.length; k++) {
    bs[k].onclick = function () {
      APP_BG.bg = this.getAttribute('data-ab');
      var all = $('sheet').querySelectorAll('[data-ab]');
      for (var z = 0; z < all.length; z++) all[z].classList.toggle('on', all[z] === this);
      save();
    };
  }
  var ps = $('sheet').querySelectorAll('[data-ap]');
  for (var m = 0; m < ps.length; m++) {
    ps[m].onclick = function () {
      APP_BG.pat = this.getAttribute('data-ap');
      var all2 = $('sheet').querySelectorAll('[data-ap]');
      for (var z2 = 0; z2 < all2.length; z2++) all2[z2].classList.toggle('on', all2[z2] === this);
      save();
    };
  }
}

/* ---------- app lock ---------- */
var LKPIN = '', LKHID = 0;
function lockOn() { return S('lock_on') === '1'; }
function lockLen() { var n = Number(S('lock_len') || 4); return n >= 4 && n <= 6 ? n : 4; }
function b64u(buf) {
  var b = btoa(String.fromCharCode.apply(null, new Uint8Array(buf)));
  return b.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function unb64u(s) {
  var b = s.replace(/-/g, '+').replace(/_/g, '/');
  while (b.length % 4) b += '=';
  var raw = atob(b), out = new Uint8Array(raw.length);
  for (var i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
  return out;
}
function fpAvailable() {
  try { return !!(window.PublicKeyCredential && navigator.credentials && navigator.credentials.create); } catch (e) { return false; }
}
function fpHasCred() { try { return fpAvailable() && !!localStorage.getItem('kc_lock_cred'); } catch (e) { return false; } }
function fpRegister() {
  if (!fpAvailable()) return Promise.reject(new Error('unsupported'));
  var ch = crypto.getRandomValues(new Uint8Array(32));
  var uid = crypto.getRandomValues(new Uint8Array(16));
  return navigator.credentials.create({ publicKey: {
    challenge: ch,
    rp: { name: (CFG && CFG.name) || 'Chat', id: location.hostname },
    user: { id: uid, name: (ME && ME.username) || 'user', displayName: (ME && ME.name) || 'user' },
    pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }],
    authenticatorSelection: { authenticatorAttachment: 'platform', userVerification: 'required', residentKey: 'preferred' },
    timeout: 60000, attestation: 'none'
  } }).then(function (cred) {
    if (!cred || !cred.rawId) throw new Error('nope');
    localStorage.setItem('kc_lock_cred', b64u(cred.rawId));
    return true;
  });
}
function fpCheck() {
  var id = null;
  try { id = localStorage.getItem('kc_lock_cred'); } catch (e) {}
  if (!id || !fpAvailable()) return Promise.reject(new Error('none'));
  var ch = crypto.getRandomValues(new Uint8Array(32));
  return navigator.credentials.get({ publicKey: {
    challenge: ch, timeout: 60000, userVerification: 'required',
    allowCredentials: [{ type: 'public-key', id: unb64u(id) }]
  } }).then(function (as) { return !!as; });
}
function lockDots(n) {
  var total = lockLen(), h = '';
  for (var i = 0; i < total; i++) h += '<i class="' + (i < n ? 'on' : '') + '"></i>';
  return h;
}
var AR_DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
var AR_MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
function lockClock() {
  var d = new Date();
  var hh = d.getHours(), mm = d.getMinutes();
  return {
    t: arDigits((hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm),
    d: AR_DAYS[d.getDay()] + ' ' + arDigits(d.getDate()) + ' ' + AR_MONTHS[d.getMonth()]
  };
}
var LK_LET = { 2: 'ABC', 3: 'DEF', 4: 'GHI', 5: 'JKL', 6: 'MNO', 7: 'PQRS', 8: 'TUV', 9: 'WXYZ', 0: '+' };
function paintLock() {
  var ar = LANG === 'ar';
  var el = $('lockScr'); if (!el) return;
  var h = '<div class="lkwrap">' +
    '<div class="lknotif" id="lkNotif"></div>' +
    '<div class="lkmk">' + IC.lock(20) + '</div>' +
    '<small class="lks" id="lkMsg">' + E(ar ? 'أدخل الرقم السري' : 'Enter passcode') + '</small>' +
    '<div class="lkdots" id="lkDots">' + lockDots(LKPIN.length) + '</div>' +
    '<div class="lkpad">';
  for (var i = 1; i <= 9; i++) h += '<button data-lk="' + i + '"><b>' + i + '</b><span>' + (LK_LET[i] || '') + '</span></button>';
  if (fpHasCred()) h += '<button class="lkfp" data-fp="1">' + IC.user(22) + '</button>';
  else h += '<button class="lkempty" disabled></button>';
  h += '<button data-lk="0"><b>0</b><span>+</span></button>';
  h += '<button class="lkdel" data-lkdel="1"><b>' + E(ar ? 'حذف' : 'Delete') + '</b></button>';
  h += '</div>' +
    '<button class="lkout" id="lkOut">' + E(ar ? 'نسيت الرقم؟' : 'Forgot passcode?') + '</button></div>';
  el.innerHTML = h;
  el.className = 'lockscr';
  document.body.classList.add('locked');
  var bs = el.querySelectorAll('[data-lk]');
  for (var j = 0; j < bs.length; j++) {
    bs[j].onclick = function () { lockPress(this.getAttribute('data-lk')); };
  }
  var dl = el.querySelector('[data-lkdel]');
  if (dl) dl.onclick = function () {
    LKPIN = LKPIN.slice(0, -1);
    var d = $('lkDots'); if (d) d.innerHTML = lockDots(LKPIN.length);
  };
  var fp = el.querySelector('[data-fp]');
  if (fp) fp.onclick = function () {
    if (!fpHasCred()) return;
    fpCheck().then(function (ok) {
      if (ok) unlockApp();
      else { var m = $('lkMsg'); if (m) m.textContent = LANG === 'ar' ? 'لم يتم التحقق' : 'Not verified'; }
    }).catch(function () {
      var m = $('lkMsg'); if (m) m.textContent = LANG === 'ar' ? 'تعذر التحقق بالبصمة. استخدم الرقم.' : 'Fingerprint failed. Use the passcode.';
    });
  };
  var out = $('lkOut');
  if (out) out.onclick = function () { forgotPinSheet(); };
  loadLockNotifs();
}

function forgotPinSheet() {
  var ar = LANG === 'ar';
  var h = sheetHead(ar ? 'نسيت الرقم؟' : 'Forgot passcode?');
  h += '<div class="sbody"><p class="note">' + E(ar ? 'اكتب كلمة سر حسابك، وسيتم إزالة قفل التطبيق وفتحه.' : 'Enter your account password to remove the app lock and open the app.') + '</p>' +
    '<input id="lkPw" type="password" autocomplete="current-password" placeholder="' + E(ar ? 'كلمة السر' : 'Password') + '">' +
    '<div class="err" id="lkPwErr"></div>' +
    '<button class="btn" id="lkPwGo">' + E(ar ? 'إزالة القفل وفتح التطبيق' : 'Remove lock and open') + '</button>' +
    '<button class="btn ghost" id="lkPwOut">' + E(ar ? 'تسجيل الخروج بدلًا من ذلك' : 'Log out instead') + '</button></div>';
  openSheet(h); bindSheetClose();
  $('lkPwOut').onclick = function () {
    api('/api/logout', {}).then(function () { location.reload(); });
  };
  $('lkPwGo').onclick = function () {
    var pw = ($('lkPw').value || '');
    var err = $('lkPwErr');
    if (!pw) { err.textContent = ar ? 'اكتب كلمة السر' : 'Enter the password'; err.style.display = 'block'; return; }
    $('lkPwGo').disabled = true;
    api('/api/lock', { action: 'forgot', password: pw }).then(function (r) {
      $('lkPwGo').disabled = false;
      if (!r.ok) {
        err.textContent = (r.d && r.d.message) || (ar ? 'كلمة السر غير صحيحة' : 'Wrong password');
        err.style.display = 'block';
        return;
      }
      if (ME && ME.settings) { ME.settings.lock_on = '0'; delete ME.settings.lock_hash; }
      try { localStorage.removeItem('kc_lock_cred'); } catch (e) {}
      closeSheet();
      unlockApp();
      toast(ar ? 'تمت إزالة القفل' : 'Lock removed');
    });
  };
}
function loadLockNotifs() {
  var box = $('lkNotif'); if (!box) return;
  api('/api/chats').then(function (r) {
    var box2 = $('lkNotif'); if (!box2) return;
    var ar = LANG === 'ar';
    var list = (r.ok && r.d && r.d.chats ? r.d.chats : []).filter(function (c) { return (c.unread || 0) > 0; });
    list.sort(function (a, b) { return (b.last_at || 0) - (a.last_at || 0); });
    if (!list.length) { box2.innerHTML = ''; box2.className = 'lknotif'; return; }
    var top = list.slice(0, 3), h = '';
    for (var i = 0; i < top.length; i++) {
      var c = top[i];
      h += '<div class="lkcard">' + avHTML(c.name, c.username, c.avatar_id, 'xs') +
        '<div class="lkx"><b>' + E(c.name || c.username) + '</b><small>' + E(ar ? 'رسالة جديدة' : 'New message') + '</small></div>' +
        '<i class="lktm">' + E(ago(c.last_at || Date.now())) + '</i></div>';
    }
    if (list.length > 3) {
      h += '<div class="lkmore">' + E(ar ? 'لديك ' + (list.length - 3) + ' إشعارات أخرى' : 'You have ' + (list.length - 3) + ' more') + '</div>';
    }
    box2.innerHTML = h;
    box2.className = 'lknotif has';
  });
}
var LK_TICK = 0;
function lockPress(d) {
  if (LKPIN.length >= lockLen()) return;
  LKPIN += String(d);
  var box = $('lkDots'); if (box) box.innerHTML = lockDots(LKPIN.length);
  if (LKPIN.length === lockLen()) setTimeout(lockSubmit, 120);
}
function lockSubmit() {
  var pin = LKPIN;
  api('/api/lock', { action: 'check', pin: pin }).then(function (r) {
    if (r.ok) { unlockApp(); return; }
    LKPIN = '';
    var box = $('lkDots'); if (box) box.innerHTML = lockDots(0);
    var m = $('lkMsg');
    if (m) m.textContent = (r.d && r.d.message) || (LANG === 'ar' ? 'الرقم غير صحيح' : 'Wrong PIN');
    var w = $('lockScr'); if (w) { w.classList.remove('shake'); void w.offsetWidth; w.classList.add('shake'); }
  });
}
function lockApp() {
  if (!lockOn() || !ME) return;
  LKPIN = '';
  paintLock();
}
function unlockApp() {
  LKPIN = '';
  clearInterval(LK_TICK);
  var el = $('lockScr');
  if (el) el.className = 'lockscr hidden';
  document.body.classList.remove('locked');
}
function lockPinSheet(has) {
  var ar = LANG === 'ar';
  var h = sheetHead(ar ? (has ? 'تغيير الرقم السري' : 'تعيين رقم سري') : (has ? 'Change PIN' : 'Set a PIN'));
  h += '<div class="sbody">';
  if (has) h += '<input id="lkOld" type="password" inputmode="numeric" maxlength="6" placeholder="' + E(ar ? 'الرقم الحالي' : 'Current PIN') + '">';
  h += '<input id="lkA" type="password" inputmode="numeric" maxlength="6" placeholder="' + E(ar ? 'الرقم الجديد (4 إلى 6 أرقام)' : 'New PIN (4 to 6 digits)') + '">';
  h += '<input id="lkB" type="password" inputmode="numeric" maxlength="6" placeholder="' + E(ar ? 'تأكيد الرقم' : 'Confirm PIN') + '">';
  h += '<button class="btn" id="lkSave">' + E(ar ? 'حفظ' : 'Save') + '</button></div>';
  openSheet(h); bindSheetClose();
  $('lkSave').onclick = function () {
    var a = ($('lkA').value || '').replace(/\D/g, ''), b2 = ($('lkB').value || '').replace(/\D/g, '');
    var oldp = has ? (($('lkOld').value || '').replace(/\D/g, '')) : '';
    if (!/^\d{4,6}$/.test(a)) { toast(ar ? 'الرقم من 4 إلى 6 أرقام' : 'PIN must be 4 to 6 digits'); return; }
    if (a !== b2) { toast(ar ? 'الرقمان غير متطابقين' : 'The PINs do not match'); return; }
    api('/api/lock', { action: 'set', pin: a, old_pin: oldp }).then(function (r) {
      if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
      ME.settings = ME.settings || {}; ME.settings.lock_on = '1'; ME.settings.lock_len = String(a.length);
      closeSheet(); renderSet();
      toast(ar ? 'تم تشغيل قفل التطبيق' : 'App lock is on');
    });
  };
}
function lockClearSheet() {
  var ar = LANG === 'ar';
  var h = sheetHead(ar ? 'إيقاف قفل التطبيق' : 'Turn off app lock');
  h += '<div class="sbody"><input id="lkCur" type="password" inputmode="numeric" maxlength="6" placeholder="' + E(ar ? 'الرقم السري' : 'Your PIN') + '">' +
    '<button class="btn" id="lkOff">' + E(ar ? 'إيقاف القفل' : 'Turn off') + '</button></div>';
  openSheet(h); bindSheetClose();
  $('lkOff').onclick = function () {
    api('/api/lock', { action: 'clear', pin: ($('lkCur').value || '').replace(/\D/g, '') }).then(function (r) {
      if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
      ME.settings = ME.settings || {}; delete ME.settings.lock_on; delete ME.settings.lock_len;
      try { localStorage.removeItem('kc_lock_cred'); } catch (e) {}
      closeSheet(); renderSet();
      toast(ar ? 'تم إيقاف قفل التطبيق' : 'App lock is off');
    });
  };
}

/* ---------- push notifications ---------- */
var PUSH = { on: false, ready: false };
function pushB64(s) { return unb64u(s.replace(/-/g, '+').replace(/_/g, '/')); }
function pushLoad() {
  api('/api/push').then(function (r) {
    PUSH.ready = r.ok;
    PUSH.on = !!(r.ok && r.d && r.d.count > 0);
    PUSH.key = (r.d && r.d.key) || '';
    if (SET_PAGE === 'notif') renderSet();
  });
}
function pushToggle() {
  var ar = LANG === 'ar';
  if (PUSH.on) {
    navigator.serviceWorker.ready.then(function (reg) {
      return reg.pushManager.getSubscription().then(function (sub) {
        var ep = sub && sub.endpoint;
        return Promise.all([sub ? sub.unsubscribe() : null, api('/api/push', { action: 'unsub', endpoint: ep || '' })]);
      });
    }).then(function () {
      PUSH.on = false; renderSet();
      toast(ar ? 'تم إيقاف الإشعارات' : 'Notifications off');
    }).catch(function () {
      api('/api/push', { action: 'unsub' }).then(function () { PUSH.on = false; renderSet(); });
    });
    return;
  }
  if (!('serviceWorker' in navigator) || !('PushManager' in window) || typeof Notification === 'undefined') {
    toast(ar ? 'هذا المتصفح لا يدعم الإشعارات' : 'This browser does not support notifications');
    return;
  }
  Notification.requestPermission().then(function (perm) {
    if (perm !== 'granted') {
      toast(ar ? 'لم يُسمح بالإشعارات من إعدادات الهاتف' : 'Notifications were not allowed in the phone settings');
      return;
    }
    navigator.serviceWorker.ready.then(function (reg) {
      return reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: pushB64(PUSH.key) });
    }).then(function (sub) {
      return api('/api/push', { sub: sub.toJSON() });
    }).then(function (r2) {
      if (!r2.ok) { toast((r2.d && r2.d.message) || t('common.error')); return; }
      PUSH.on = true; renderSet();
      toast(ar ? 'تم تشغيل الإشعارات' : 'Notifications on');
    }).catch(function () {
      toast(ar ? 'تعذر تشغيل الإشعارات على هذا المتصفح' : 'Could not enable notifications here');
    });
  });
}
function deleteAccountSheet() {
  var ar = LANG === 'ar';
  var h = sheetHead(ar ? 'حذف الحساب' : 'Delete account') + '<div class="sbody">' +
    '<p class="note">' + E(ar
      ? 'الحذف نهائي. تمسح كل رسائلك وصورك وريلزك ومنشوراتك واشتراكاتك في الإشعارات، ويختفي حسابك للجميع. اكتب كلمة السر للتأكيد.'
      : 'This is permanent. Your messages, photos, reels, posts and notification subscriptions are removed and the account disappears for everyone. Type your password to confirm.') + '</p>' +
    '<input id="delPw" type="password" placeholder="' + E(ar ? 'كلمة السر' : 'Password') + '" autocomplete="current-password">' +
    '<button class="btn danger" id="delGo">' + E(ar ? 'احذف حسابي نهائيًا' : 'Delete my account permanently') + '</button>' +
    '<div class="note" id="delNote"></div></div>';
  openSheet(h); bindSheetClose();
  var go = $('delGo');
  go.onclick = function () {
    var pw = ($('delPw').value || '');
    if (!pw) { $('delNote').textContent = ar ? 'اكتب كلمة السر' : 'Type your password'; return; }
    go.disabled = true;
    $('delNote').textContent = ar ? 'جارٍ الحذف…' : 'Deleting…';
    api('/api/account', { action: 'delete', password: pw }).then(function (r) {
      if (!r.ok) {
        go.disabled = false;
        $('delNote').textContent = (r.d && r.d.message) || (ar ? 'تعذر الحذف' : 'Could not delete');
        return;
      }
      try { localStorage.clear(); } catch (e) {}
      try { if (window.caches) caches.keys().then(function (ks) { ks.forEach(function (k) { caches.delete(k); }); }); } catch (e) {}
      try { ME = null; } catch (e) {}
      closeSheet();
      location.replace('/');
    });
  };
}
function pushTest() {
  var ar = LANG === 'ar';
  api('/api/push', { action: 'test' }).then(function (r) {
    if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
    toast((r.d && r.d.sent) ? (ar ? 'أُرسل الإشعار' : 'Notification sent') : (ar ? 'لا يوجد اشتراك على هذا الهاتف' : 'No subscription on this phone'));
  });
}

/* ---------- close friends ---------- */
var CF = { people: [], count: 0 };
function loadClose() {
  var box = $('cfList'); if (!box) return;
  api('/api/close').then(function (r) {
    if (!r.ok) {
      box.innerHTML = '<div class="setrow"><span class="setx"><b>' + E(LANG === 'ar' ? 'تعذر التحميل' : 'Could not load') + '</b></span></div>';
      return;
    }
    CF.people = r.d.people || []; CF.count = r.d.count || 0;
    paintClose();
  });
}
function paintClose() {
  var box = $('cfList'); if (!box) return;
  var ar = LANG === 'ar';
  if (!CF.people.length) {
    box.innerHTML = '<div class="setrow"><span class="setx"><b>' + E(ar ? 'لا يوجد أحد بعد' : 'Nobody yet') + '</b><small>' +
      E(ar ? 'تابع أشخاصًا أو ابدأ محادثة ليظهروا هنا' : 'Follow people or start a chat and they appear here') + '</small></span></div>';
    return;
  }
  var h = '';
  for (var i = 0; i < CF.people.length; i++) {
    var p = CF.people[i];
    h += '<button class="setrow cfrow" data-cf="' + p.id + '">' + avHTML(p.name, p.username, p.avatar_id, 'sm') +
      '<span class="setx"><b>' + E(p.name || p.username) + '</b><small>' + unameHTML(p.username) + '</small></span>' +
      '<i class="tog' + (p.on ? ' on' : '') + '"></i></button>';
  }
  box.innerHTML = h;
  var bs = box.querySelectorAll('[data-cf]');
  for (var j = 0; j < bs.length; j++) {
    bs[j].onclick = function () {
      var id = Number(this.getAttribute('data-cf'));
      var p = null, k;
      for (k = 0; k < CF.people.length; k++) if (CF.people[k].id === id) p = CF.people[k];
      if (!p) return;
      var want = !p.on;
      api('/api/close', { action: want ? 'add' : 'remove', user_id: id }).then(function (r2) {
        if (!r2.ok) { toast((r2.d && r2.d.message) || t('common.error')); return; }
        p.on = want; CF.count = (r2.d && r2.d.count) || 0;
        paintClose();
        toast(want ? (LANG === 'ar' ? 'أُضيف إلى المقربين' : 'Added to close friends')
                   : (LANG === 'ar' ? 'أُزيل من المقربين' : 'Removed from close friends'));
      });
    };
  }
}

function savePref(action, extra) {
  var body = { action: action };
  for (var k in extra) body[k] = extra[k];
  if (CUR && CUR.type === 'group') { body.group_id = CUR.id; return api('/api/group-pref', body); }
  body.chat_id = CUR.id;
  return api('/api/chat-pref', body, unlockedTok());
}
function fxSheet() {
  var ar = LANG === 'ar';
  var cur = (CUR.data && CUR.data.fx) || '';
  var opts = [['', ar ? 'بلا مؤثرات' : 'None', '\u2014']];
  var order = ['rose', 'heart', 'snow', 'star', 'leaf', 'balloon', 'confetti', 'bubble', 'crown'];
  for (var q = 0; q < order.length; q++) opts.push([order[q], fxName(order[q]), FX_DEF[order[q]].ch]);
  var h = sheetHead(ar ? 'مؤثرات المحادثة' : 'Chat effects');
  h += '<div class="sbody"><div class="fxOpts">';
  for (var i = 0; i < opts.length; i++) {
    h += '<button class="fxOpt' + (cur === opts[i][0] ? ' on' : '') + '" data-fx="' + opts[i][0] + '"><i>' + opts[i][2] + '</i><span>' + E(opts[i][1]) + '</span></button>';
  }
  h += '</div><p class="note">' + E(ar ? 'يسقط المؤثر فوق المحادثة أثناء فتحها، ويُحفظ لكل محادثة على حدة.' : 'The effect falls over the chat while it is open, and is saved per chat.') + '</p></div>';
  openSheet(h); bindSheetClose();
  var bs = $('sheet').querySelectorAll('[data-fx]');
  for (var j = 0; j < bs.length; j++) {
    bs[j].onclick = function () {
      var v = this.getAttribute('data-fx');
      savePref('fx', { fx: v }).then(function (r) {
        if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
        CUR.data.fx = v;
        paintFx(v);
        closeSheet();
      });
    };
  }
}
function b64u(buf) {
  var b = new Uint8Array(buf), str = '';
  for (var i = 0; i < b.length; i++) str += String.fromCharCode(b[i]);
  return btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function fromB64u(v) {
  var str = String(v).replace(/-/g, '+').replace(/_/g, '/');
  while (str.length % 4) str += '=';
  var bin = atob(str), out = new Uint8Array(bin.length);
  for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
function bioSupported() { return !!(window.PublicKeyCredential && navigator.credentials && navigator.credentials.create); }
function bioPlatformOk() {
  if (!bioSupported() || !PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable) return Promise.resolve(false);
  return PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable().then(function (v) { return !!v; }).catch(function () { return false; });
}
function bioStore(chatId, val) {
  try {
    if (val === null) localStorage.removeItem('kc_bio_' + chatId);
    else localStorage.setItem('kc_bio_' + chatId, JSON.stringify(val));
  } catch (e) {}
}
function bioGet(chatId) {
  try {
    var v = localStorage.getItem('kc_bio_' + chatId);
    return v ? JSON.parse(v) : null;
  } catch (e) { return null; }
}
function bioRegister() {
  if (!bioSupported()) { toast('جهازك لا يدعم فتح المحادثة بالبصمة'); return; }
  var chatId = CUR.id;
  var secret = b64u(crypto.getRandomValues(new Uint8Array(24)));
  navigator.credentials.create({ publicKey: {
    challenge: crypto.getRandomValues(new Uint8Array(32)),
    rp: { name: 'لمة', id: location.hostname },
    user: { id: crypto.getRandomValues(new Uint8Array(16)), name: (ME && ME.username) || 'user', displayName: (ME && ME.name) || 'user' },
    pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }],
    authenticatorSelection: { authenticatorAttachment: 'platform', userVerification: 'required', residentKey: 'preferred' },
    timeout: 60000,
    attestation: 'none'
  } }).then(function (cred) {
    var cid = b64u(cred.rawId);
    return api('/api/chat-pref', { action: 'set-bio', chat_id: chatId, secret: secret, cred_id: cid }).then(function (r) {
      if (!r.ok) { toast((r.d && r.d.message) || 'تعذر تسجيل البصمة'); return; }
      bioStore(chatId, { id: cid, secret: secret });
      if (CUR && CUR.data) CUR.data.bio = true;
      closeSheet();
      toast('تم تسجيل البصمة على هذا الجهاز');
    });
  }).catch(function () { toast('ما قدرناش نسجل البصمة على الجهاز ده'); });
}
function bioUnlock(silent) {
  var st = bioGet(CUR.id);
  if (!st) { if (!silent) toast('البصمة غير مسجلة على هذا الجهاز'); return; }
  navigator.credentials.get({ publicKey: {
    challenge: crypto.getRandomValues(new Uint8Array(32)),
    allowCredentials: [{ type: 'public-key', id: fromB64u(st.id) }],
    userVerification: 'required',
    timeout: 60000
  } }).then(function () {
    return api('/api/chat-pref', { action: 'bio-unlock', chat_id: CUR.id, secret: st.secret }).then(function (r) {
      if (r.ok) { UNLOCK[CUR.id] = r.d.token || ''; closeSheet(); loadThread(true); startPoll(CUR.id); }
      else toast((r.d && r.d.message) || 'تعذر فتح المحادثة');
    });
  }).catch(function () { if (!silent) toast('ما قدرناش نتحقق من البصمة'); });
}
function pinSheet() {
  var has = !!(CUR.data && CUR.data.pinned);
  var h = sheetHead(t('pin.setTitle'));
  h += '<div class="sbody">';
  if (has) h += '<p class="note">' + E(t('pin.current')) + '</p><input id="pinOld" type="password" inputmode="numeric" maxlength="8" placeholder="••••">';
  h += '<input id="pinA" type="password" inputmode="numeric" maxlength="8" placeholder="' + E(t('pin.pin')) + '">';
  h += '<input id="pinB" type="password" inputmode="numeric" maxlength="8" placeholder="' + E(t('pin.confirm')) + '">';
  h += '<button class="btn" id="pinSave">' + E(t('pin.save')) + '</button>';
  if (has) h += '<button class="btn ghost" id="pinDel">' + E(t('pin.remove')) + '</button>';
  if (has) {
    h += '<div class="sect">فتح المحادثة بالبصمة</div>';
    var bioOn = !!(CUR.data && CUR.data.bio) && !!bioGet(CUR.id);
    if (!bioSupported()) {
      h += '<p class="note">جهازك لا يدعم فتح المحادثة بالبصمة. الرقم السري يعمل عاديًا.</p>';
    } else if (bioOn) {
      h += '<button class="btn ghost" id="bioOff">إلغاء فتح المحادثة بالبصمة</button>';
    } else {
      h += '<button class="btn" id="bioOn">تسجيل البصمة على هذا الجهاز</button>';
      h += '<p class="note">تتم المصادقة بالبصمة على جهازك، ويبقى الرقم السري بديلًا إذا لم تكن البصمة متاحة.</p>';
    }
  }
  h += '</div>';
  openSheet(h); bindSheetClose();
  $('pinSave').onclick = function () {
    var a = ($('pinA').value || '').replace(/\D/g, ''), b = ($('pinB').value || '').replace(/\D/g, '');
    if (a.length < 4) { toast(t('pin.min')); return; }
    if (a !== b) { toast(t('pin.match')); return; }
    api('/api/chat-pref', { action: 'set-pin', chat_id: CUR.id, pin: a }, unlockedTok()).then(function (r) {
      if (r.ok) { CUR.data.pinned = true; toast(t('profile.saved')); closeSheet(); }
      else toast((r.d && r.d.message) || t('common.error'));
    });
  };
  var bo = $('bioOn');
  if (bo) bo.onclick = function () { bioRegister(); };
  var bf = $('bioOff');
  if (bf) bf.onclick = function () {
    api('/api/chat-pref', { action: 'bio-off', chat_id: CUR.id }, unlockedTok()).then(function (r) {
      if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
      bioStore(CUR.id, null);
      if (CUR.data) CUR.data.bio = false;
      toast('اتلغى فتح المحادثة بالبصمة');
      closeSheet();
    });
  };
  var dl = $('pinDel');
  if (dl) dl.onclick = function () {
    var old = ($('pinOld').value || '').replace(/\D/g, '');
    api('/api/chat-pref', { action: 'remove-pin', chat_id: CUR.id, pin: old }, unlockedTok()).then(function (r) {
      if (r.ok) { CUR.data.pinned = false; toast(t('profile.saved')); closeSheet(); }
      else toast((r.d && r.d.message) || t('pin.wrong'));
    });
  };
}
function askPin() {
  var h = sheetHead(t('pin.title'));
  var canBio = !!(CUR && CUR.id) && bioSupported() && !!bioGet(CUR.id) && !(CUR.data && CUR.data.bio === false);
  h += '<div class="sbody">';
  if (canBio) h += '<button class="btn" id="pinBio">افتح بالبصمة</button>';
  h += '<p class="note">' + E(t('pin.enter')) + '</p>' +
    '<input id="pinIn" type="password" inputmode="numeric" maxlength="8" placeholder="••••">' +
    '<button class="btn' + (canBio ? ' ghost' : '') + '" id="pinGo">' + E(t('pin.open')) + '</button></div>';
  openSheet(h); bindSheetClose();
  if (canBio) {
    $('pinBio').onclick = function () { bioUnlock(false); };
    bioPlatformOk().then(function (ok) { if (ok) setTimeout(function () { bioUnlock(true); }, 300); });
  }
  $('pinGo').onclick = function () {
    var v = ($('pinIn').value || '').replace(/\D/g, '');
    api('/api/chat-pref', { action: 'unlock', chat_id: CUR.id, pin: v }).then(function (r) {
      if (r.ok) { UNLOCK[CUR.id] = r.d.token || ''; closeSheet(); loadThread(true); startPoll(CUR.id); }
      else toast(t('pin.wrong'));
    });
  };
}
function isMuted(d) { return !!(d && d.mute); }
function muteLabel(u) {
  if (u === 0 || u === undefined || u === null) return 'دائمًا';
  var left = u - Date.now();
  if (left <= 0) return '';
  if (left < 9 * 3600 * 1000) return '٨ ساعات';
  if (left < 8 * 86400 * 1000) return 'أسبوع';
  return 'دائمًا';
}
function muteSheet() {
  if (!CUR || !CUR.data) return;
  var d = CUR.data, ar = LANG === 'ar', isG = CUR.type === 'group';
  var h = sheetHead(ar ? 'كتم الإشعارات' : 'Mute notifications');
  h += '<div class="hint" style="padding:0 18px 10px">' + E(ar
    ? (isG ? 'لن تصلك إشعارات من هذه المجموعة، وستبقى الرسائل تصل عاديًا.'
           : 'لن تصلك إشعارات من هذه المحادثة، وستبقى الرسائل تصل عاديًا.')
    : 'You will not get notifications from this chat. Messages still arrive.') + '</div>';
  h += '<div class="shlist">';
  var opts = [[8 * 3600 * 1000, ar ? '٨ ساعات' : '8 hours'], [7 * 86400 * 1000, ar ? 'أسبوع' : '1 week'], [0, ar ? 'دائمًا' : 'Always']];
  for (var i = 0; i < opts.length; i++) {
    h += '<button data-mu="' + opts[i][0] + '">' + IC.bellOff(20) + '<span>' + E(opts[i][1]) + '</span></button>';
  }
  if (isMuted(d)) h += '<button data-mu="-1" class="danger">' + IC.bell(20) + '<span>' + E(ar ? 'إلغاء الكتم' : 'Unmute') + '</span></button>';
  h += '</div>';
  openSheet(h); bindSheetClose();
  var bs = $('sheet').querySelectorAll('[data-mu]');
  for (var j = 0; j < bs.length; j++) {
    bs[j].onclick = function () { var v = Number(this.getAttribute('data-mu')); closeSheet(); setMute(v); };
  }
}
function setMute(v) {
  if (!CUR) return;
  var ar = LANG === 'ar';
  var body = { scope: CUR.type === 'group' ? 'group' : 'chat', id: CUR.id, action: v < 0 ? 'unmute' : 'mute' };
  if (v >= 0) body.until = v ? Date.now() + v : 0;
  api('/api/mute', body).then(function (r) {
    if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
    if (!CUR.data) CUR.data = {};
    CUR.data.mute = r.d.muted ? 1 : 0;
    CUR.data.mute_until = r.d.mute_until || 0;
    paintMuteIcon();
    toast(r.d.muted ? (ar ? 'تم كتم الإشعارات' : 'Notifications muted') : (ar ? 'تم إلغاء الكتم' : 'Notifications on'));
    loadChats();
    if (CUR.type === 'group') loadGroups();
  });
}
function paintMuteIcon() {
  var el = $('thMute'); if (!el) return;
  var d = (CUR && CUR.data) || {};
  el.innerHTML = isMuted(d) ? IC.bellOff(14) : '';
  el.className = 'muteIco' + (isMuted(d) ? ' on' : '');
}
function setBlock(userId, block) {
  api('/api/block', { user_id: userId, action: block ? 'block' : 'unblock' }).then(function (r) {
    if (!r.ok) { toast(t('common.error')); return; }
    toast(block ? t('blocked.done') : t('blocked.removed'));
    if (CUR && CUR.data) { CUR.data.blocked = block; loadThread(true); }
    loadChats();
  });
}

/* ---------- stories ---------- */
function loadStories() {
  api('/api/stories').then(function (r) {
    if (!r.ok) return;
    STORIES.mine = r.d.mine || [];
    STORIES.others = r.d.others || [];
    STORIES.viewers = r.d.viewers || [];
    STORIES.viewersHidden = !!r.d.viewers_hidden;
    STORIES.bgs = r.d.bgs || ['#0d9488'];
    rebuildRings();
    renderStories();
    if (CURSCREEN === 's-chats') renderChats();
    if (CURSCREEN === 's-profile') renderProfile();
    var dot = $('storyDot');
    if (dot) dot.className = 'dot' + (STORIES.others.length ? '' : ' hidden');
  });
}
var ST_MORE = false, ST_CHANS = [], ST_CHANS_LOADED = false;
var ST_HIDE = {}, ST_PINS = [];
try { ST_HIDE = JSON.parse(localStorage.getItem('kc_ch_hide') || '{}') || {}; } catch (e) { ST_HIDE = {}; }
try { ST_PINS = JSON.parse(localStorage.getItem('kc_ch_pin') || '[]') || []; } catch (e) { ST_PINS = []; }
function stChSave() {
  try { localStorage.setItem('kc_ch_hide', JSON.stringify(ST_HIDE)); } catch (e) {}
  try { localStorage.setItem('kc_ch_pin', JSON.stringify(ST_PINS)); } catch (e) {}
}
function stChHidden(id) { return !!ST_HIDE[String(id)]; }
function stChPinned(id) {
  for (var i = 0; i < ST_PINS.length; i++) if (String(ST_PINS[i]) === String(id)) return true;
  return false;
}
function stChSort() {
  function rank(id) {
    for (var i = 0; i < ST_PINS.length; i++) if (String(ST_PINS[i]) === String(id)) return i;
    return 9999;
  }
  ST_CHANS.sort(function (a, b) { return rank(a.id) - rank(b.id); });
}
function stAgo(ts) {
  if (!ts) return '';
  var sec = Math.floor((Date.now() - ts) / 1000);
  if (sec < 60) return 'now';
  var m = Math.floor(sec / 60);
  if (m < 60) return m + (m === 1 ? ' minute' : ' minutes');
  var d = new Date(ts), n = new Date();
  if (d.toDateString() === n.toDateString()) {
    var hh = Math.floor(m / 60);
    return hh + (hh === 1 ? ' hour' : ' hours');
  }
  var y = new Date(n.getTime() - 86400000);
  if (d.toDateString() === y.toDateString()) return 'Yesterday';
  return pad(d.getDate()) + '/' + pad(d.getMonth() + 1);
}
function loadStChans() {
  api('/api/channels').then(function (r) {
    if (!r.ok) { ST_CHANS = []; renderStories(); return; }
    var all = (r.d.following || []).concat(r.d.mine || [], r.d.discover || []);
    var seen = {}, list = [], i, c;
    for (i = 0; i < all.length && list.length < 6; i++) {
      c = all[i];
      if (!c || seen[c.id] || stChHidden(c.id)) continue;
      seen[c.id] = 1; list.push(c);
    }
    ST_CHANS = list;
    stChSort();
    renderStories();
  }).catch(function () { ST_CHANS = []; });
}
function stChMenu(id) {
  var ar0 = LANG === 'ar';
  var c = null, i;
  for (i = 0; i < ST_CHANS.length; i++) if (String(ST_CHANS[i].id) === String(id)) c = ST_CHANS[i];
  if (!c) return;
  var pin = stChPinned(c.id);
  var h = sheetHead(c.name || (ar0 ? 'قناة' : 'Channel'));
  h += '<div class="shlist">' +
    '<button id="chPin">' + IC.pin(19) + '<span>' + E(ar0 ? (pin ? 'إلغاء التثبيت' : 'تثبيت القناة') : (pin ? 'Unpin channel' : 'Pin channel')) + '</span></button>' +
    '<button id="chDel" class="danger">' + IC.trash(19) + '<span>' + E(ar0 ? 'حذف القناة' : 'Delete channel') + '</span></button>' +
    '</div>';
  openSheet(h); bindSheetClose();
  var pb = $('chPin'), db = $('chDel');
  if (pb) pb.onclick = function () {
    closeSheet();
    if (stChPinned(c.id)) {
      ST_PINS = ST_PINS.filter(function (x) { return String(x) !== String(c.id); });
      toast(ar0 ? 'اتشالت من المثبتة' : 'Unpinned');
    } else {
      ST_PINS.unshift(c.id);
      toast(ar0 ? 'اتثبتت فوق' : 'Pinned to top');
    }
    stChSave(); stChSort(); renderStories();
  };
  if (db) db.onclick = function () {
    closeSheet();
    ST_HIDE[String(c.id)] = 1;
    ST_PINS = ST_PINS.filter(function (x) { return String(x) !== String(c.id); });
    stChSave();
    ST_CHANS = ST_CHANS.filter(function (x) { return String(x.id) !== String(c.id); });
    renderStories();
    toast(ar0 ? 'اتحذفت من القنوات' : 'Channel removed');
    api('/api/channels', { action: 'unfollow', id: c.id }).catch(function () {});
  };
}
function stMenuSheet() {
  var ar0 = LANG === 'ar';
  var h = sheetHead(ar0 ? 'التحديثات' : 'Updates');
  h += '<div class="pad">' +
    '<button class="btn ghost" id="stmSaved">' + E(ar0 ? 'الحالات المحفوظة' : 'Saved statuses') + '</button>' +
    '<button class="btn ghost" id="stmSet">' + E(ar0 ? 'الإعدادات' : 'Settings') + '</button>' +
    '</div>';
  openSheet(h); bindSheetClose();
  if ($('stmSaved')) $('stmSaved').onclick = function () { closeSheet(); show('s-profile'); };
  if ($('stmSet')) $('stmSet').onclick = function () { closeSheet(); var b = $('btnMe') || $('nvMe'); if (b) b.click(); };
}
function renderStories() {
  var wrap = $('stWrap'); if (!wrap) return;
  var ar0 = LANG === 'ar';
  var tt = $('stTitle'); if (tt) tt.textContent = ar0 ? 'التحديثات' : 'Updates';
  var sb = $('stSearch');
  if (sb) { sb.innerHTML = IC.search(20); sb.onclick = function () { var b = $('btnSearch'); if (b) b.click(); }; }
  var mb = $('stMenu');
  if (mb) { mb.innerHTML = IC.more(20); mb.onclick = stMenuSheet; }
  var cb = $('stCam');
  if (cb) { cb.innerHTML = IC.cam(26); cb.onclick = function () { storyCompose('photo'); }; }

  if (!ST_CHANS_LOADED) { ST_CHANS_LOADED = true; loadStChans(); }

  var mine = STORIES.mine || [], others = STORIES.others || [];
  var unseen = [], seen = [], i, k;
  for (i = 0; i < others.length; i++) {
    var o = others[i], allSeen = true;
    for (k = 0; k < o.stories.length; k++) if (!o.stories[k].seen) allSeen = false;
    (allSeen ? seen : unseen).push({ i: i, o: o });
  }
  var LIM = ST_MORE ? 999 : 6;
  var shown = unseen.slice(0, LIM), rest = unseen.length - shown.length;
  var s0 = mine[0];
  var h = '';

  h += '<div class="stsec"><span>' + E(ar0 ? 'الحالة' : 'Status') + '</span><span class="stlock">' + IC.lock(13) + '</span></div>';

  h += '<div class="strow" data-me="1"><div class="stme">' +
    '<div class="string' + (mine.length ? '' : ' plain') + '">' + avHTML(ME.name, ME.username, ME.avatar_id) + '</div>' +
    '<span class="stplus" data-plus="1">' + IC.plus(13) + '</span></div>' +
    '<div class="mid"><b>' + E(ar0 ? 'حالتي' : 'My status') + '</b><small>' +
      (mine.length ? '<i class="stime" dir="ltr">' + E(stAgo(s0.created_at)) + '</i>' : E(ar0 ? 'اضغط لإضافة حالة' : 'Tap to add a status')) +
    '</small></div></div>';

  h += '<div class="stsec"><span>' + E(ar0 ? 'التحديثات الحديثة' : 'Recent updates') + '</span></div>';
  if (!unseen.length) {
    h += '<div class="stempty"><b>' + E(unseen.length || seen.length ? (ar0 ? 'شاهدت كل شيء' : 'You are all caught up') : (ar0 ? 'لا توجد تحديثات جديدة' : 'No new updates')) + '</b><p>' +
      E(seen.length ? (ar0 ? 'لا توجد تحديثات جديدة الآن. ما شاهدته بالأسفل.' : 'Nothing new right now. Viewed updates are below.') : (ar0 ? 'لما حد من أصحابك ينشر حالة، هتلاقيها هنا وتختفي لوحدها بعد يوم كامل.' : 'When your friends post a status it shows up here and disappears after 24 hours.')) +
      '</p><button class="stempty-btn" data-add="1">' + E(ar0 ? 'اعمل حالة' : 'Post a status') + '</button></div>';
  } else {
    for (i = 0; i < shown.length; i++) {
      var ou = shown[i].o, st0 = ou.stories[0];
      h += '<div class="strow" data-open="' + shown[i].i + '">' +
        '<div class="string">' + avHTML(ou.user.name, ou.user.username, ou.user.avatar_id) + '</div>' +
        '<div class="mid"><b>' + E(ou.user.name) + '</b><small>' + '<i class="stime" dir="ltr">' + E(stAgo(st0.created_at)) + '</i>' + '</small></div>' +
        (ou.stories.length > 1 ? '<span class="tm">' + E(num(ou.stories.length)) + '</span>' : '') + '</div>';
    }
    if (rest > 0) h += '<div class="stmore" data-more="1"><span>' + E((ar0 ? 'عرض ' : 'Show ') + num(rest) + (ar0 ? ' أخرى' : ' more')) + '</span>' + IC.back(16) + '</div>';
  }

  if (seen.length) {
    h += '<div class="stsec"><span>' + E(ar0 ? 'التحديثات التي شاهدتها' : 'Viewed updates') + '</span></div>';
    for (i = 0; i < seen.length; i++) {
      var os2 = seen[i].o, st1 = os2.stories[0];
      h += '<div class="strow seen" data-open="' + seen[i].i + '">' +
        '<div class="string seen">' + avHTML(os2.user.name, os2.user.username, os2.user.avatar_id) + '</div>' +
        '<div class="mid"><b>' + E(os2.user.name) + '</b><small>' + '<i class="stime" dir="ltr">' + E(stAgo(st1.created_at)) + '</i>' + '</small></div></div>';
    }
  }

  h += '<div class="stsec"><span>' + E(ar0 ? 'القنوات' : 'Channels') + '</span><span class="grow"></span>' +
    '<button class="stexpl" data-explore="1">' + E(ar0 ? 'استكشف' : 'Explore') + '</button></div>';
  if (!ST_CHANS.length) {
    h += '<div class="stempty"><b>' + E(ar0 ? 'لا توجد قنوات بعد' : 'No channels yet') + '</b><p>' + E(ar0 ? 'اضغط «استكشف» وتلاقي قنوات تقدر تتابعها.' : 'Tap Explore to find channels you can follow.') + '</p></div>';
  } else {
    for (i = 0; i < ST_CHANS.length; i++) {
      var c = ST_CHANS[i];
      h += '<div class="strow chrow' + (stChPinned(c.id) ? ' pinned' : '') + '" data-ch="' + c.id + '">' +
        '<div class="stcav" style="background:' + E(colOf(c.name || 'x')) + '">' + E((c.name || '?').slice(0, 1)) + '</div>' +
        '<div class="mid"><b>' + (stChPinned(c.id) ? '<i class="chpin">' + IC.pin(13) + '</i>' : '') + E(c.name) + '</b>' +
        '<small>' + E(c.about || (ar0 ? 'قناة' : 'Channel')) + '</small></div>' +
        '<button class="chmore" data-chmenu="' + c.id + '" aria-label="' + E(ar0 ? 'خيارات القناة' : 'Channel options') + '">' + IC.more(18) + '</button></div>';
    }
  }

  wrap.innerHTML = h;
  var me = wrap.querySelector('[data-me]');
  if (me) me.onclick = function () { if (mine.length) openStoryView('mine'); else storyCompose(); };
  var pl = wrap.querySelector('[data-plus]');
  if (pl) pl.onclick = function (ev) { ev.stopPropagation(); storyCompose(); };
  var ads = wrap.querySelectorAll('[data-add]');
  for (i = 0; i < ads.length; i++) ads[i].onclick = function (ev) { ev.stopPropagation(); storyCompose(); };
  var ops = wrap.querySelectorAll('[data-open]');
  for (i = 0; i < ops.length; i++) ops[i].onclick = function () { openStoryView(Number(this.getAttribute('data-open'))); };
  var mo = wrap.querySelector('[data-more]');
  if (mo) mo.onclick = function () { ST_MORE = true; renderStories(); };
  var ex = wrap.querySelector('[data-explore]');
  if (ex) ex.onclick = function () { show('s-chans'); loadChannels(); };
  var chs = wrap.querySelectorAll('[data-ch]');
  for (i = 0; i < chs.length; i++) chs[i].onclick = function () { openChannel(Number(this.getAttribute('data-ch'))); };
  var chm = wrap.querySelectorAll('[data-chmenu]');
  for (i = 0; i < chm.length; i++) chm[i].onclick = function (ev) { ev.stopPropagation(); stChMenu(this.getAttribute('data-chmenu')); };
}
function openStoryView(which) {
  var list = [], title = '', av = '';
  if (which === 'mine') {
    list = STORIES.mine; title = t('stories.yourStory');
    av = avHTML(ME.name, ME.username, ME.avatar_id, 'sm');
  } else {
    var o = STORIES.others[which]; if (!o) return;
    list = o.stories; title = o.user.name;
    av = avHTML(o.user.name, o.user.username, o.user.avatar_id, 'sm');
  }
  if (!list.length) return;
  STORY_VIEW = { list: list, i: 0, own: which === 'mine', timer: null,
    name: which === 'mine' ? ME.name : STORIES.others[which].user.name,
    username: which === 'mine' ? ME.username : STORIES.others[which].user.username,
    avatar_id: which === 'mine' ? ME.avatar_id : STORIES.others[which].user.avatar_id };
  $('storyView').className = 'storyview on';
  if (!POPPING) layerPush('story', function () { if (STORY_VIEW) clearTimeout(STORY_VIEW.timer); STORY_VIEW = null; $('storyView').className = 'storyview'; });
  paintStory();
}
function paintStory() {
  var v = STORY_VIEW; if (!v) return;
  var s = v.list[v.i];
  var bars = '';
  for (var i = 0; i < v.list.length; i++) {
    bars += '<i><b style="width:' + (i < v.i ? 100 : 0) + '%" id="sb' + i + '"></b></i>';
  }
  var h = '<div class="sv-bars">' + bars + '</div><div class="sv-top">' + avHTML(v.name, v.username, v.avatar_id, 'sm') +
    '<div><b>' + E(v.own ? t('stories.yourStory') : v.name) + '</b><small>' + E(ago(s.created_at)) + '</small></div>' +
    (s.aud === 'close' ? '<i class="sv-aud">' + E(LANG === 'ar' ? 'المقربون' : 'Close friends') + '</i>' : '') +
    '<button class="x" id="svX">' + IC.close(22) + '</button></div>';
  var svBody, svBg = E(s.bg);
  if (s.kind === 'photo') svBody = '<img src="' + photoURL(s.media_id) + '" alt="">';
  else if (s.kind === 'voice') {
    svBg = 'linear-gradient(165deg,' + E(s.bg) + ' 0%,' + E(s.bg) + 'cc 45%,#101528 100%)';
    svBody = '<div class="sv-voice"><div class="svmic">' + IC.mic(30) + '</div>' +
      '<div class="voice svplayer" data-audio="' + photoURL(s.media_id) + '" data-dur="' + (s.duration || 0) + '">' +
      '<button class="pbtn" aria-label="' + E(LANG === 'ar' ? 'تشغيل' : 'Play') + '">' + PLAY_SVG + '</button>' +
      '<span class="wave"><i class="wfill"></i></span>' +
      '<small class="vt">' + E(durLabel(s.duration)) + '</small></div></div>';
  } else svBody = E(s.body);
  var qBlock = '';
  if (s.q_type === 'poll') {
    var opts = s.q_opts || [];
    /* the API hands back the stored JSON text; without parsing it the poll renders
       one option per character */
    if (typeof opts === 'string') { try { opts = JSON.parse(opts); } catch (e) { opts = []; } }
    if (!Array.isArray(opts)) opts = [];
    var tot = s.q_total || 0;
    qBlock += '<div class="svq"><b>' + E(s.q_text || '') + '</b>';
    for (var oi = 0; oi < opts.length; oi++) {
      var cnt = (s.q_counts && s.q_counts[oi]) || 0;
      var pc = tot ? Math.round(cnt * 100 / tot) : 0;
      var mineOpt = s.q_mine && s.q_mine.opt === oi;
      if (v.own) {
        qBlock += '<div class="qopt ro' + (mineOpt ? ' mine' : '') + '"><span class="qfill" style="width:' + pc + '%"></span><span class="qtxt">' + E(opts[oi]) + '</span><span class="qn">' + num(cnt) + '</span></div>';
      } else {
        qBlock += '<button class="qopt' + (mineOpt ? ' mine' : '') + '" data-sq="' + s.id + '" data-opt="' + oi + '"><span class="qfill" style="width:' + (mineOpt || (s.q_mine ? pc : 0)) + '%"></span><span class="qtxt">' + E(opts[oi]) + '</span>' + (s.q_mine ? '<span class="qn">' + pc + '%</span>' : '') + '</button>';
      }
    }
    qBlock += '<div class="qfoot">' + num(tot) + ' ' + E(LANG === 'ar' ? 'إجابة' : 'answers') + '</div></div>';
  } else if (s.q_type === 'question') {
    qBlock += '<div class="svq"><b>' + E(s.q_text || '') + '</b>';
    if (v.own) {
      qBlock += '<div class="qfoot">' + (s.q_total || 0) + ' ' + E(LANG === 'ar' ? 'إجابة' : 'answers') + '</div>';
      qBlock += '<button class="qanswers" id="svAnswers" data-sid="' + s.id + '">' + E(LANG === 'ar' ? 'عرض الإجابات' : 'See answers') + '</button>';
    } else if (s.q_mine) {
      qBlock += '<div class="qmine">' + E(LANG === 'ar' ? 'إجابتك: ' : 'Your answer: ') + E(s.q_mine.text || '') + '</div>';
    } else {
      qBlock += '<div class="qansrow"><input id="svQIn" maxlength="200" placeholder="' + E(LANG === 'ar' ? 'اكتب إجابتك' : 'Write your answer') + '">' +
        '<button id="svQGo" data-sid="' + s.id + '">' + IC.send(16) + '</button></div>';
    }
    qBlock += '</div>';
  }
  h += '<div class="sv-body" style="background:' + svBg + '">' + svBody + qBlock + '</div>';
  var svBot = '';
  if (v.own && !v.hl) {
    var vs = (STORIES.viewers || []).filter(function (x) { return x.story_id === s.id; });
    svBot += '<div class="sv-viewers">' + (STORIES.viewersHidden ? E(LANG === 'ar' ? 'مخفي لديك' : 'Hidden') : (vs.length ? vs.map(function (x) { return E(x.name); }).join(', ') + ' · ' + num(vs.length) + ' ' + E(vs.length === 1 ? t('stories.viewer') : t('stories.viewers')) : E(t('stories.noViewers')))) + '</div>';
  }
  if (v.own && !v.hl) svBot += '<div class="sv-arch"><button class="btn ghost" id="svArch">' + E(LANG === 'ar' ? 'حفظ في الهايلايتس' : 'Save to highlights') + '</button></div>';
  if (v.own || v.hl) svBot += '<div class="sv-foot">' + E(t('stories.expires')) + '</div>';
  if (svBot) h += '<div class="sv-bottom">' + svBot + '</div>';
  if (!v.own && !v.hl) {
    h += '<div class="sv-reply"><input id="svReplyIn" maxlength="200" placeholder="' + E(LANG === 'ar' ? 'اكتب ردًا على القصة' : 'Reply to this story') + '">' +
      '<button id="svReplyGo" aria-label="' + E(LANG === 'ar' ? 'إرسال' : 'Send') + '">' + IC.send(18) + '</button></div>';
  }
  $('storyView').innerHTML = h;
  $('storyView').classList.toggle('hasrep', !v.own && !v.hl);
  var vp = document.querySelector('#storyView [data-audio]');
  if (vp) bindVoice(vp);
  $('svX').onclick = closeStory;
  var ri = $('svReplyIn'), rg = $('svReplyGo');
  if (ri) ri.onfocus = function () { clearTimeout(v.timer); };
  if (rg) rg.onclick = function () {
    var txt = (ri && ri.value || '').trim();
    var ar0 = LANG === 'ar';
    if (!txt) return;
    clearTimeout(v.timer);
    var un = v.username;
    api('/api/chats', { username: un }).then(function (r) {
      if (!r.ok || !r.d || !r.d.id) { toast((r.d && r.d.message) || t('common.error')); return; }
      api('/api/chat', { id: r.d.id, body: (ar0 ? 'ردًا على قصتك: ' : 'Reply to your story: ') + txt }).then(function (r2) {
        if (!r2.ok) { toast((r2.d && r2.d.message) || t('common.error')); return; }
        toast(ar0 ? 'تم إرسال الرد' : 'Reply sent');
        closeStory();
      });
    });
  };
  var ab = $('svArch');
  if (ab) ab.onclick = function () {
    api('/api/highlight', { story_id: s.id }).then(function (r) {
      if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
      toast(LANG === 'ar' ? 'تمت الإضافة للهايلايتس' : 'Added to highlights');
      hlRefreshAll();
    });
  };
  var qos = document.querySelectorAll('#storyView [data-sq]');
  for (var qj = 0; qj < qos.length; qj++) {
    qos[qj].onclick = function () {
      var sid = Number(this.getAttribute('data-sid') || this.getAttribute('data-sq'));
      var oi = Number(this.getAttribute('data-opt'));
      api('/api/story-q', { story_id: sid, opt: oi }).then(function (r) {
        if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
        var st = STORY_VIEW.list[STORY_VIEW.i];
        st.q_counts = r.d.counts; st.q_total = r.d.total; st.q_mine = { opt: oi };
        paintStory();
      });
    };
  }
  var qin0 = $('svQIn');
  if (qin0) qin0.addEventListener('focus', function () { if (STORY_VIEW) clearTimeout(STORY_VIEW.timer); });
  var qgo = $('svQGo');
  if (qgo) qgo.onclick = function () {
    var sid = Number(this.getAttribute('data-sid'));
    var inp = $('svQIn');
    var txt = (inp && inp.value || '').trim();
    if (!txt) return;
    api('/api/story-q', { story_id: sid, text: txt }).then(function (r) {
      if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
      var st = STORY_VIEW.list[STORY_VIEW.i];
      st.q_total = r.d.total; st.q_mine = { text: txt };
      toast(LANG === 'ar' ? 'تم إرسال إجابتك' : 'Answer sent');
      paintStory();
    });
  };
  var qa = $('svAnswers');
  if (qa) qa.onclick = function () {
    var sid = Number(this.getAttribute('data-sid'));
    if (STORY_VIEW) clearTimeout(STORY_VIEW.timer);
    api('/api/story-q?story_id=' + sid).then(function (r) {
      if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
      var hh = sheetHead(LANG === 'ar' ? 'إجابات السؤال' : 'Answers');
      hh += '<div class="sbody">';
      if (!r.d.answers.length) hh += '<p class="note">' + E(LANG === 'ar' ? 'لا توجد إجابات بعد.' : 'No answers yet.') + '</p>';
      for (var ai = 0; ai < r.d.answers.length; ai++) {
        var a = r.d.answers[ai];
        hh += '<div class="ansrow"><b>' + E(a.name) + '</b><span dir="auto">' + E(a.text) + '</span></div>';
      }
      hh += '</div>';
      openSheet(hh); $('sheetWrap').classList.add('overstory'); bindSheetClose();
    });
  };
  v.dur = s.kind === 'voice' ? (Math.max(2, s.duration || 5) * 1000 + 1500) : 6200;
  v.t0 = Date.now(); v.pausedAt = 0;
  var cur = $('sb' + v.i);
  if (cur) { cur.style.transition = 'width ' + v.dur + 'ms linear'; setTimeout(function () { cur.style.width = '100%'; }, 30); }
  if (!v.own) api('/api/story-view', { id: s.id });
  clearTimeout(v.timer);
  v.timer = setTimeout(nextStory, v.dur);
  storyGestures();
}
function pauseStory() {
  var v = STORY_VIEW; if (!v || v.pausedAt) return;
  clearTimeout(v.timer); v.timer = null;
  v.pausedAt = Date.now() - (v.t0 || Date.now());
  var cur = $('sb' + v.i);
  if (cur) {
    var pw = (cur.parentNode.getBoundingClientRect().width) || 1;
    var cw = cur.getBoundingClientRect().width;
    cur.style.transition = 'none';
    cur.style.width = Math.min(100, Math.max(0, cw / pw * 100)) + '%';
  }
}
function resumeStory() {
  var v = STORY_VIEW; if (!v || !v.pausedAt) return;
  var dur = v.dur || 6200, left = Math.max(300, dur - v.pausedAt);
  var cur = $('sb' + v.i);
  if (cur) {
    cur.style.transition = 'width ' + left + 'ms linear';
    setTimeout(function () { cur.style.width = '100%'; }, 20);
  }
  clearTimeout(v.timer);
  v.timer = setTimeout(nextStory, left);
  v.t0 = Date.now() - v.pausedAt;
  v.pausedAt = 0;
}
function storyGestures() {
  var el = $('storyView');
  if (!el || el.getAttribute('data-gest') === '1') return;
  el.setAttribute('data-gest', '1');
  var sy = 0, sx = 0, down = false, dragged = false;
  var skip = function (t) {
    try { return !!(t && t.closest && t.closest('input,textarea,button,.sv-reply,.qansrow,.sv-voice,.voice')); } catch (e) { return false; }
  };
  var reset = function () { el.style.transform = ''; el.style.opacity = ''; };
  el.addEventListener('pointerdown', function (e) {
    if (skip(e.target)) return;
    sy = e.clientY; sx = e.clientX; down = true; dragged = false;
    pauseStory();
  });
  el.addEventListener('pointermove', function (e) {
    if (!down) return;
    var dy = e.clientY - sy, dx = Math.abs(e.clientX - sx);
    if (dy > 6 && dy > dx) {
      dragged = true;
      el.style.transform = 'translateY(' + Math.min(dy, 240) + 'px)';
      el.style.opacity = String(Math.max(0.3, 1 - dy / 420));
    }
  });
  var finish = function (e) {
    if (!down) return;
    down = false;
    var dy = (e && e.clientY ? e.clientY : sy) - sy;
    reset();
    if (dragged && dy > 90) { closeStory(); return; }
    resumeStory();
  };
  el.addEventListener('pointerup', finish);
  el.addEventListener('pointercancel', finish);
  el.addEventListener('pointerleave', function () { if (down) { down = false; reset(); resumeStory(); } });
}
function titleOf(v) { var s = v.list[0]; return (s && s._name) || (STORIES.others[0] && '') || ''; }
function nextStory() {
  var v = STORY_VIEW; if (!v) return;
  v.i++;
  if (v.i >= v.list.length) { closeStory(); loadStories(); return; }
  paintStory();
}
function closeStory() {
  if (STORY_VIEW) clearTimeout(STORY_VIEW.timer);
  STORY_VIEW = null;
  try { $('storyView').style.transform = ''; $('storyView').style.opacity = ''; } catch (e) {}
  $('storyView').className = 'storyview';
  layerClose('story');
}
function postStory(p) {
  api('/api/stories', p).then(function (r) {
    if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
    closeSheet(); loadStories(); toast(t('profile.saved'));
  });
}
var STV = { mr: null, ch: [], t0: 0, tm: 0 };
function storyCompose() {
  var ar0 = LANG === 'ar';
  var bgs = STORIES.bgs && STORIES.bgs.length ? STORIES.bgs : ['#0d9488'];
  var FONTS = [
    ['system-ui,-apple-system,"Segoe UI",sans-serif', 'Aa'],
    ['Georgia,"Times New Roman",serif', 'Aa'],
    ['"Courier New",monospace', 'Aa']
  ];
  var EMOJI = ['😀','😂','🥰','😍','😎','🤍','✨','🔥','🌙','🌿','☕','🎧','📷','💬','🎉','🙏','❤️','💚','💜','🌹','⭐','🍀','🎈','👍'];

  var h = '<div class="scWrap">' +
    '<div class="scTop">' +
      '<button class="scX" id="scClose" aria-label="' + E(ar0 ? 'إغلاق' : 'Close') + '">✕</button>' +
      '<b>' + E(ar0 ? 'قصتك' : 'Your status') + '</b>' +
      '<button class="scAud" id="scAud"><span id="scAudTxt">' + E(ar0 ? 'الجميع' : 'Everyone') + '</span>' + F('<path d="m6 9 6 6 6-6"/>', 16) + '</button>' +
    '</div>' +
    '<div class="scStage" id="scStage">' +
      '<div class="scPrev" id="scPrev"><span id="scPrevTxt"></span></div>' +
      '<div class="scRail">' +
        '<button class="scR" id="scColor" aria-label="' + E(ar0 ? 'اللون' : 'Colour') + '"><i class="scDot" id="scDot"></i></button>' +
        '<button class="scR scAa" id="scFont">Aa</button>' +
        '<button class="scR" id="scEmoji" aria-label="' + E(ar0 ? 'رموز' : 'Emoji') + '">☺</button>' +
      '</div>' +
    '</div>' +
    '<div class="scSwatches" id="scSwatches" hidden></div>' +
    '<div class="scEmojiRow" id="scEmojiRow" hidden></div>' +
    '<textarea id="stBody" class="scInput" maxlength="300" placeholder="' + E(ar0 ? 'اكتب حالتك…' : 'Type your status…') + '"></textarea>' +
    '<div class="scExtra" id="scExtra" hidden>' +
      '<input id="qText" maxlength="90" placeholder="' + E(ar0 ? 'اكتب السؤال' : 'Write the question') + '">' +
      '<div id="qOpts"><input id="qO1" maxlength="40" placeholder="' + E(ar0 ? 'الاختيار الأول' : 'First option') + '">' +
      '<input id="qO2" maxlength="40" placeholder="' + E(ar0 ? 'الاختيار الثاني' : 'Second option') + '"></div>' +
    '</div>' +
    '<div class="scRow" id="scRow">' +
      '<button class="scAtt" id="scGal">' + F('<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="m4 18 5-5 3 3 3-3 5 5"/>', 22) + '<span>' + E(ar0 ? 'معرض' : 'Gallery') + '</span></button>' +
      '<button class="scAtt scCam" id="scCam">' + F('<path d="M4 8h3l1.6-2h6.8L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.4"/>', 24) + '<span>' + E(ar0 ? 'كاميرا' : 'Camera') + '</span></button>' +
      '<button class="scAtt" id="scTxt">' + F('<path d="M4 19 9 5l5 14M6 14h6"/><path d="M15 19v-9m0 9h5m-5-9h5"/>', 22) + '<span>' + E(ar0 ? 'نص' : 'Text') + '</span></button>' +
      '<button class="scAtt" id="scPlus" aria-label="' + E(ar0 ? 'المزيد' : 'More') + '">' + F('<path d="M12 5v14M5 12h14"/>', 22) + '<span>' + E(ar0 ? 'المزيد' : 'More') + '</span></button>' +
    '</div>' +
    '<div class="scMore" id="scMore" hidden>' +
      '<button data-q="poll">' + E(ar0 ? 'استفتاء' : 'Poll') + '</button>' +
      '<button data-q="question">' + E(ar0 ? 'سؤال' : 'Question') + '</button>' +
      '<button id="stVoice">' + E(ar0 ? 'قصة صوتية' : 'Voice story') + ' <small id="stVTime"></small></button>' +
    '</div>' +
    '<button class="scPublish" id="stPost">' + E(t('stories.post')) + '</button>' +
    '<p class="scNote">' + E(t('stories.expires')) + '</p>' +
    '</div>';
  openSheet(h); bindSheetClose();

  var bg = bgs[0], aud = 'all', fontIdx = 0, QT = '';
  var stage = $('scStage'), prev = $('scPrevTxt'), body = $('stBody');

  var paint = function () {
    stage.style.background = bg;
    var t2 = (body.value || '').trim();
    prev.textContent = t2 || (ar0 ? 'اكتب حالتك…' : 'Type your status…');
    prev.style.opacity = t2 ? '1' : '.55';
    prev.style.fontFamily = FONTS[fontIdx][0];
    var len = t2.length;
    prev.style.fontSize = len > 180 ? '22px' : len > 90 ? '27px' : '32px';
    $('scDot').style.background = bg;
  };
  body.addEventListener('input', paint);
  paint();

  /* colours live behind the colour circle, not on the main screen */
  var sw = $('scSwatches');
  for (var i = 0; i < bgs.length; i++) {
    sw.innerHTML += '<button data-bg="' + E(bgs[i]) + '" style="background:' + E(bgs[i]) + '"></button>';
  }
  var sbs = sw.querySelectorAll('[data-bg]');
  for (var j = 0; j < sbs.length; j++) {
    sbs[j].onclick = function () { bg = this.getAttribute('data-bg'); paint(); sw.hidden = true; };
  }
  $('scColor').onclick = function () { sw.hidden = !sw.hidden; $('scEmojiRow').hidden = true; };
  $('scFont').onclick = function () { fontIdx = (fontIdx + 1) % FONTS.length; paint(); };
  $('scEmoji').onclick = function () {
    var row = $('scEmojiRow');
    row.hidden = !row.hidden;
    sw.hidden = true;
    if (!row.dataset.built) {
      var out = '';
      for (var e = 0; e < EMOJI.length; e++) out += '<button data-em="' + EMOJI[e] + '">' + EMOJI[e] + '</button>';
      row.innerHTML = out;
      row.dataset.built = '1';
      var ebs = row.querySelectorAll('[data-em]');
      for (var k = 0; k < ebs.length; k++) {
        ebs[k].onclick = function () {
          body.value = (body.value || '') + this.getAttribute('data-em');
          paint();
        };
      }
    }
  };

  $('scAud').onclick = function () {
    aud = aud === 'all' ? 'close' : 'all';
    $('scAudTxt').textContent = aud === 'all' ? (ar0 ? 'الجميع' : 'Everyone') : (ar0 ? 'المقربون' : 'Close friends');
  };
  $('scClose').onclick = function () { closeSheet(); };

  /* poll / question / voice sit behind «المزيد» */
  $('scPlus').onclick = function () { $('scMore').hidden = !$('scMore').hidden; };
  var qbs = $('scMore').querySelectorAll('[data-q]');
  for (var q = 0; q < qbs.length; q++) {
    qbs[q].onclick = function () {
      var k = this.getAttribute('data-q');
      QT = (QT === k) ? '' : k;
      for (var z = 0; z < qbs.length; z++) qbs[z].classList.toggle('on', qbs[z].getAttribute('data-q') === QT);
      var f = $('scExtra');
      f.hidden = !QT;
      $('qOpts').style.display = QT === 'poll' ? '' : 'none';
      var tx = $('qText');
      tx.placeholder = QT === 'poll' ? (ar0 ? 'سؤال الاستفتاء' : 'Poll question') : (ar0 ? 'اكتب سؤالك' : 'Your question');
      if (QT) f.scrollIntoView({ block: 'nearest' });
    };
  }

  var pickPhoto = function (capture) {
    var f = $('fileInput');
    f.value = '';
    if (capture) f.setAttribute('capture', 'environment'); else f.removeAttribute('capture');
    f.onchange = function () {
      var file = f.files && f.files[0]; if (!file) return;
      compressImage(file, 1024, 0.8, 220 * 1024).then(function (url) {
        if (url) postStory({ photo: url, body: ($('stBody') && $('stBody').value) || '', aud: aud });
      });
    };
    f.click();
  };
  $('scGal').onclick = function () { pickPhoto(false); };
  $('scCam').onclick = function () { pickPhoto(true); };
  $('scTxt').onclick = function () { body.focus(); };

  $('stPost').onclick = function () {
    var txt = (body.value || '').trim();
    if (!txt) { toast(ar0 ? 'اكتب حالة أولًا' : 'Write something first'); return; }
    var p = { body: txt, bg: bg, aud: aud };
    if (QT) {
      var qt = ($('qText') && $('qText').value || '').trim();
      if (qt.length < 3) { toast(ar0 ? 'اكتب السؤال' : 'Write the question'); return; }
      p.qtype = QT; p.qtext = qt;
      if (QT === 'poll') {
        var o1 = ($('qO1') && $('qO1').value || '').trim(), o2 = ($('qO2') && $('qO2').value || '').trim();
        if (!o1 || !o2) { toast(ar0 ? 'اكتب الاختيارين' : 'Write both options'); return; }
        p.qopts = [o1, o2];
      }
    }
    postStory(p);
  };

  /* voice story: same recorder as before, reachable from «المزيد» */
  $('stVoice').onclick = function () {
    var btn = $('stVoice'), lbl = $('stVTime');
    if (STV.mr) { STV.mr.stop(); return; }
    if (!navigator.mediaDevices || !window.MediaRecorder) { toast(t('thread.micBlocked')); return; }
    navigator.mediaDevices.getUserMedia({ audio: AUDIO_CONSTRAINTS }).then(function (stream) {
      STV.ch = [];
      var mo = { audioBitsPerSecond: 64000 }, mr;
      var cands = ['audio/webm;codecs=opus', 'audio/ogg;codecs=opus', 'audio/webm', 'audio/mp4'];
      for (var ci = 0; ci < cands.length; ci++) {
        try { if (window.MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(cands[ci])) { mo.mimeType = cands[ci]; break; } } catch (e) {}
      }
      try { mr = new MediaRecorder(stream, mo); }
      catch (e) { try { mr = new MediaRecorder(stream); } catch (e2) { toast(t('thread.micBlocked')); return; } }
      STV.mr = mr; STV.t0 = Date.now();
      mr.ondataavailable = function (e) { if (e.data.size) STV.ch.push(e.data); };
      mr.onstop = function () {
        stream.getTracks().forEach(function (tr) { tr.stop(); });
        var dur = Math.min(60, Math.round((Date.now() - STV.t0) / 1000));
        var blob = new Blob(STV.ch, { type: mr.mimeType || 'audio/webm' });
        STV.mr = null; clearInterval(STV.tm);
        if (btn) btn.classList.remove('rec');
        if (lbl) lbl.textContent = '';
        if (dur < 1) { toast(t('thread.tooShort')); return; }
        var fr = new FileReader();
        fr.onload = function () {
          var url = String(fr.result);
          if (url.length > 1150000) { toast(t('thread.audioBig')); return; }
          postStory({ voice: url, duration: dur, aud: aud });
        };
        fr.readAsDataURL(blob);
      };
      mr.start();
      if (btn) btn.classList.add('rec');
      STV.tm = setInterval(function () {
        var el = Math.min(60, (Date.now() - STV.t0) / 1000);
        var mm = Math.floor(el / 60), ss = Math.floor(el % 60);
        if (lbl) lbl.textContent = mm + ':' + (ss < 10 ? '0' : '') + ss;
        if (el >= 60) mr.stop();
      }, 250);
    }).catch(function () { toast(t('thread.micBlocked')); });
  };
}

/* ---------- channels ---------- */
var CHAN = { id: 0 };
function loadChannels() {
  var box = $('chanStrip'); if (!box) return;
  if (!box.innerHTML) box.innerHTML = '<div class="orbwrap">' + orbitSpin(24) + '</div>';
  api('/api/channels').then(function (r) {
    if (!r.ok) { box.innerHTML = ''; return; }
    var mine = r.d.mine || [], fol = r.d.following || [], disc = r.d.discover || [];
    var seen = {}, list = [], i, c, all = mine.concat(fol, disc);
    for (i = 0; i < all.length && list.length < 6; i++) { c = all[i]; if (seen[c.id]) continue; seen[c.id] = 1; list.push(c); }
    var ar0 = LANG === 'ar';
    var h = '<div class="sect"><span>' + (ar0 ? 'القنوات' : 'Channels') + '</span><button class="mini" id="chanNew">' + (ar0 ? 'جديدة' : 'New') + '</button></div>';
    if (!list.length) {
      h += '<div class="chanempty">' + (LANG === 'ar' ? 'القناة للنشر فقط: أنت تنشر والمتابعون يقرؤون، ولا توجد ردود.' : 'Channels are one-way: you post, people who follow you read. Nothing is sent back.') + '</div>';
    } else {
      for (i = 0; i < list.length; i++) {
        c = list[i];
        h += '<div class="row chanrow" data-ch="' + c.id + '"><div class="av" style="background:' + colOf(c.name || 'x') + '">' + E((c.name || '?').slice(0, 1)) + '</div>' +
          '<div class="mid"><div class="top"><b>' + E(c.name) + '</b><span class="tm">' + fmtShort(c.followers || 0) + (LANG === 'ar' ? ' متابع' : ((c.followers === 1) ? ' follower' : ' followers')) + '</span></div>' +
          '<div class="sub">' + E(c.about || 'Channel') + '</div></div></div>';
      }
    }
    box.innerHTML = h;
    if ($('chanNew')) $('chanNew').onclick = newChannel;
    var rs = box.querySelectorAll('[data-ch]');
    for (i = 0; i < rs.length; i++) rs[i].onclick = function () { openChannel(Number(this.getAttribute('data-ch'))); };
  });
}
function newChannel() {
  var ar = LANG === 'ar';
  var h = sheetHead(ar ? 'قناة جديدة' : 'New channel');
  h += '<div class="pad"><input id="chName" class="inp" maxlength="50" placeholder="' + E(ar ? 'اسم القناة' : 'Channel name') + '"><textarea id="chAbout" class="inp" maxlength="140" placeholder="' + E(ar ? 'عن ماذا تتحدث القناة (اختياري)' : 'What is it about (optional)') + '"></textarea>' +
    '<button class="btn" id="chCreate">' + E(ar ? 'إنشاء القناة' : 'Create channel') + '</button><div class="note">' + E(ar ? 'أنت وحدك من ينشر فيها، والمتابعون يقرؤون.' : 'Only you can post in it. Followers can read.') + '</div></div>';
  openSheet(h); bindSheetClose();
  $('chCreate').onclick = function () {
    var n = ($('chName').value || '').trim();
    if (n.length < 2) { toast(ar ? 'اكتب اسمًا للقناة' : 'Give the channel a name'); return; }
    api('/api/channels', { action: 'create', name: n, about: ($('chAbout').value || '').trim() }).then(function (r) {
      if (!r.ok) { toast((r.d && r.d.message) || 'Error'); return; }
      closeSheet(); loadChannels(); openChannel(r.d.id);
    });
  };
}
function postHTML(body) {
  var lines = String(body || '').split('\n');
  var out = '';
  for (var i = 0; i < lines.length; i++) {
    var ln = lines[i];
    if (/^https?:\/\//.test(ln.trim())) {
      var url = ln.trim();
      out += '<p class="clink"><a href="' + E(url) + '" target="_blank" rel="noopener noreferrer">' +
        (LANG === 'ar' ? 'المصدر ↗' : 'Source ↗') + '</a></p>';
    } else if (/^\(.+\)$/.test(ln.trim())) {
      out += '<p class="cnote">' + E(ln.trim()) + '</p>';
    } else {
      out += '<p>' + E(ln) + '</p>';
    }
  }
  return out;
}
function openChannel(id) {
  CHAN.id = id;
  api('/api/channels?id=' + id).then(function (r) {
    var box = $('chanBody'); if (!box) return;
    if (!r.ok) { toast((r.d && r.d.message) || 'Error'); return; }
    var c = r.d.channel, ps = r.d.posts || [], h = '', i;
    h += '<div class="chead"><button class="hbtn" id="chBack">' + IC.back(22) + '</button>' +
      '<div class="cmid"><b>' + E(c.name) + '</b><span>' + (c.followers || 0) + (LANG === 'ar' ? ' متابع' : (' follower' + ((c.followers === 1) ? '' : 's'))) + (c.owner ? (LANG === 'ar' ? ' · بواسطة ' : ' · by ') + E(c.owner) : '') + '</span></div>' +
      (c.is_owner ? '<button class="hbtn" id="chDel">' + IC.trash(20) + '</button>' : '<button class="chip" id="chFol">' + (c.following ? (LANG === 'ar' ? 'متابَع' : 'Following') : (LANG === 'ar' ? 'متابعة' : 'Follow')) + '</button>') + '</div>';
    if (c.about) h += '<div class="cabout">' + E(c.about) + '</div>';
    if (c.is_owner) h += '<div class="commbox"><textarea id="chBody" maxlength="2000" placeholder="' + E(LANG === 'ar' ? 'اكتب منشورًا' : 'Post an update') + '"></textarea><div class="row2"><span class="note">' + E(LANG === 'ar' ? 'يقرأ هذا كل من يتابع القناة.' : 'Everyone following can read this.') + '</span><button class="mini" id="chPost">' + E(LANG === 'ar' ? 'نشر' : 'Post') + '</button></div></div>';
    h += '<div id="chPosts">';
    if (!ps.length) h += '<div class="hint">' + E(LANG === 'ar' ? (c.is_owner ? 'لا توجد منشورات بعد. اكتب الأول.' : 'لا توجد منشورات بعد.') : (c.is_owner ? 'No posts yet. Write the first one.' : 'No posts yet.')) + '</div>';
    for (i = 0; i < ps.length; i++) h += '<div class="cpost">' + postHTML(ps[i].body) + '<div class="cmeta"><span>' + E(c.name) + '</span><span>·</span><span>' + E(ago(ps[i].created_at)) + '</span></div></div>';
    h += '</div>';
    box.innerHTML = h;
    show('s-channel');
    $('chBack').onclick = function () { show('s-community'); loadChannels(); };
    if ($('chFol')) $('chFol').onclick = function () {
      api('/api/channels', { action: c.following ? 'unfollow' : 'follow', id: id }).then(function (r2) { if (r2.ok) { if (!c.following) { delete ST_HIDE[String(id)]; ST_PINS = ST_PINS.filter(function (x) { return String(x) !== String(id); }); stChSave(); } openChannel(id); } });
    };
    if ($('chDel')) $('chDel').onclick = function () {
      askSheet(LANG === 'ar' ? 'تحذف القناة وكل منشوراتها؟' : 'Delete this channel and all its posts?', function () {
        api('/api/channels', { action: 'delete', id: id }).then(function (r2) { if (r2.ok) { show('s-community'); loadChannels(); toast(LANG === 'ar' ? 'تم حذف القناة' : 'Channel deleted'); } });
      });
    };
    if ($('chPost')) $('chPost').onclick = function () {
      var v = ($('chBody').value || '').trim();
      if (!v) { toast(LANG === 'ar' ? 'اكتب شيئًا أولًا' : 'Write something first'); return; }
      api('/api/channels', { action: 'post', id: id, body: v }).then(function (r2) {
        if (!r2.ok) { toast((r2.d && r2.d.message) || 'Error'); return; }
        openChannel(id);
      });
    };
  });
}

/* ---------- community ---------- */
function renderCommSegs() {
  var box = $('commSegs'); if (!box) return;
  box.innerHTML = '<button data-sp="all" class="' + (COMM_SPACE === 'all' ? 'on' : '') + '">' + ST('<path d="M4 6.5h16M4 12h16M4 17.5h16"/>', 16, 1.9) + '<span>' + E(LANG === 'ar' ? 'الكل' : 'All') + '</span></button>' +
    '<button data-sp="girls" class="' + (COMM_SPACE === 'girls' ? 'on' : '') + '">' + '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="9" r="4.6"/><path d="M12 13.6V21M9 18h6"/></svg>' + '<span>' + E(LANG === 'ar' ? 'بنات' : 'Girls') + '</span></button>' +
    '<button data-sp="guys" class="' + (COMM_SPACE === 'guys' ? 'on' : '') + '">' + '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="10" cy="10" r="4.6"/><path d="M13.4 6.6 19 6.6V12.2M19 6.6l-5.4 5.4"/></svg>' + '<span>' + E(LANG === 'ar' ? 'شباب' : 'Guys') + '</span></button>';
  var bs = box.querySelectorAll('[data-sp]');
  for (var i = 0; i < bs.length; i++) {
    bs[i].onclick = function () { COMM_SPACE = this.getAttribute('data-sp'); renderCommSegs(); loadCommunity(COMM_SPACE); };
  }
}
var cPhotoData = '', cPollData = null;
var cAnonVal = 1;
function commPollSheet() {
  var ar = LANG === 'ar';
  var h = sheetHead(ar ? 'استفتاء جديد' : 'New poll');
  h += '<div class="sbody"><input id="cpQ" maxlength="120" placeholder="' + E(ar ? 'اكتب سؤالك' : 'Your question') + '">' +
    '<input id="cpO1" maxlength="60" placeholder="' + E(ar ? 'اختيار ١' : 'Option 1') + '">' +
    '<input id="cpO2" maxlength="60" placeholder="' + E(ar ? 'اختيار ٢' : 'Option 2') + '">' +
    '<input id="cpO3" maxlength="60" placeholder="' + E(ar ? 'اختيار ٣ (اختياري)' : 'Option 3 (optional)') + '">' +
    '<button class="btn" id="cpGo">' + E(ar ? 'حط الاستفتاء في المنشور' : 'Add poll to post') + '</button></div>';
  openSheet(h); bindSheetClose();
  $('cpGo').onclick = function () {
    var q = ($('cpQ').value || '').trim();
    var opts = [$('cpO1').value, $('cpO2').value, $('cpO3').value].map(function (x) { return (x || '').trim(); }).filter(Boolean);
    if (q.length < 3) { toast(ar ? 'اكتب السؤال' : 'Write the question'); return; }
    if (opts.length < 2) { toast(ar ? 'لازم اختيارين على الأقل' : 'At least two options'); return; }
    cPollData = { q: q, options: opts };
    closeSheet();
    var pv = $('cPollPrev');
    if (pv) pv.innerHTML = '<div class="cpollprev"><b>' + E(q) + '</b><span>' + E(opts.join(' · ')) + '</span><button id="cpClear">' + E(ar ? 'شيل' : 'Remove') + '</button></div>';
    var cl = $('cpClear');
    if (cl) cl.onclick = function () { cPollData = null; var z = $('cPollPrev'); if (z) z.innerHTML = ''; };
  };
}
var MENTION_CANDS = null;
function mentionCands(cb) {
  if (MENTION_CANDS) { cb(MENTION_CANDS); return; }
  var seed = [];
  for (var i = 0; i < COMM_PS.length; i++) {
    var a = COMM_PS[i] && COMM_PS[i].author;
    if (a && a.username) seed.push({ name: a.name, username: a.username });
  }
  api('/api/chats').then(function (r) {
    var list = (r.ok && r.d && r.d.chats) ? r.d.chats : [];
    for (var j = 0; j < list.length; j++) {
      if (list[j].username) seed.push({ name: list[j].name, username: list[j].username });
    }
    var seen = {}, out = [];
    for (var k = 0; k < seed.length; k++) {
      var key = String(seed[k].username).toLowerCase();
      if (!seen[key]) { seen[key] = 1; out.push(seed[k]); }
    }
    MENTION_CANDS = out;
    cb(out);
  });
}
function renderCommBox() {
  var box = $('commBox'); if (!box) return;
  var ar = LANG === 'ar';
  if (COMM_SPACE === 'all') {
    box.innerHTML = '<div class="callnote">' + E(ar ? 'هذه أحدث المنشورات من بنات وشباب. للنشر، اختر بنات أو شباب.' : 'Latest posts from both spaces. Pick Girls or Guys to post.') + '</div>';
    return;
  }
  var av = (typeof avHTML === 'function') ? avHTML(ME && ME.name, ME && ME.username, ME && ME.avatar_id, 'sm') : '';
  var camIco = '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5h3l1.4-2h8.2l1.4 2h3v10.5a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5Z"/><circle cx="12" cy="13.6" r="3.4"/></svg>';
  var sendIco = '<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><path d="M3.4 20.4 21 12 3.4 3.6l.1 6.5L15 12 3.5 13.9Z"/></svg>';
  box.innerHTML = '<div class="cnew">' +
      '<div class="cav">' + av + '</div>' +
      '<div class="cin"><input id="cBody" maxlength="600" placeholder="' + E(ar ? 'اكتب ما تفكر فيه...' : 'What is on your mind...') + '"></div>' +
      '<button class="cico" id="cPollBtn" aria-label="' + E(ar ? 'استفتاء' : 'Poll') + '">' + IC.poll(19) + '</button>' +
      '<button class="cico" id="cPhotoBtn" aria-label="' + E(ar ? 'إضافة صورة' : 'Add a photo') + '">' + camIco + '</button>' +
      '<button class="csend" id="cPost" aria-label="' + E(ar ? 'نشر' : 'Post') + '">' + sendIco + '</button>' +
    '</div><div id="cPollPrev"></div><div id="cPrev"></div><div class="cnote"><button class="canon on" id="cAnon">' + E(ar ? 'مجهول' : 'Anonymous') + '</button><span id="cAnonNote">' + E(ar ? 'منشورك هيظهر من غير اسمك' : 'Your post shows without your name') + '</span></div>' +
    '<input type="file" id="cFile" accept="image/*" style="display:none">';
  $('cPost').onclick = function () {
    var v = ($('cBody').value || '').trim();
    if (v.length < 2 && !cPhotoData && !cPollData) { toast(t('common.error')); return; }
    var payload = { space: COMM_SPACE, body: v, photo: cPhotoData, anon: cAnonVal };
    if (cPollData) payload.poll = { question: cPollData.q, options: cPollData.options };
    api('/api/community', payload).then(function (r) {
      if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
      $('cBody').value = ''; cPhotoData = ''; cPollData = null;
      $('cPrev').innerHTML = ''; $('cPollPrev').innerHTML = '';
      loadCommunity(COMM_SPACE);
    });
  };
  var pollBtn = $('cPollBtn');
  if (pollBtn) pollBtn.onclick = commPollSheet;
  var anonBtn = $('cAnon');
  if (anonBtn) anonBtn.onclick = function () {
    cAnonVal = cAnonVal ? 0 : 1;
    this.className = 'canon' + (cAnonVal ? ' on' : '');
    this.textContent = cAnonVal ? (LANG === 'ar' ? 'مجهول' : 'Anonymous') : (LANG === 'ar' ? 'باسمي' : 'My name');
    var nt = $('cAnonNote');
    if (nt) nt.textContent = cAnonVal ? (LANG === 'ar' ? 'منشورك هيظهر من غير اسمك' : 'Your post shows without your name') : (LANG === 'ar' ? 'منشورك هيظهر باسمك وصورتك' : 'Your post shows your name and photo');
  };
  var cb0 = $('cBody');
  if (cb0 && box) {
    var sug = document.createElement('div'); sug.id = 'cSug'; sug.className = 'csug';
    box.appendChild(sug);
    var sTimer = null;
    cb0.oninput = function () {
      var v = cb0.value, m = /(^|\s)@([A-Za-z0-9_.]{0,20})$/.exec(v);
      if (sTimer) clearTimeout(sTimer);
      if (!m) { sug.innerHTML = ''; return; }
      var qq = m[2];
      sTimer = setTimeout(function () {
        mentionCands(function (all) {
          var ql = String(qq || '').toLowerCase();
          var us = all.filter(function (u) {
            return !ql || String(u.username).toLowerCase().indexOf(ql) === 0 || String(u.name || '').toLowerCase().indexOf(ql) === 0;
          }).slice(0, 6);
          if (!us.length) { sug.innerHTML = ''; return; }
          var hh = '';
          for (var ui = 0; ui < us.length; ui++) {
            hh += '<button data-sug="' + E(us[ui].username) + '"><b>' + E(us[ui].name || us[ui].username) + '</b><span dir="ltr">@' + E(us[ui].username) + '</span></button>';
          }
          sug.innerHTML = hh;
          var bt = sug.querySelectorAll('[data-sug]');
          for (var bi = 0; bi < bt.length; bi++) {
            bt[bi].onclick = function () {
              var un = this.getAttribute('data-sug');
              cb0.value = cb0.value.replace(/@([A-Za-z0-9_.]{0,20})$/, '@' + un + ' ');
              sug.innerHTML = ''; cb0.focus();
            };
          }
        });
      }, 220);
    };
  }
  $('cPhotoBtn').onclick = function () { $('cFile').click(); };
  $('cFile').onchange = function () {
    var f = this.files && this.files[0]; if (!f) return;
    compressImage(f, 1024, 0.8, 220 * 1024).then(function (url) {
      cPhotoData = url;
      $('cPrev').innerHTML = '<img src="' + url + '" style="width:100%;border-radius:14px;margin:8px 0">';
    });
  };
}
function richTxt(txt) {
  var out = E(String(txt || ''));
  out = out.replace(/(^|[\s(>])#([\u0600-\u06FF0-9A-Za-z_]{2,30})/g, function (m, p1, p2) {
    return p1 + '<a class="tg" data-tag="' + p2 + '">#' + p2 + '</a>';
  });
  out = out.replace(/(^|[\s(>])@([A-Za-z0-9_.]{3,20})/g, function (m, p1, p2) {
    return p1 + '<a class="mn" data-mn="' + p2 + '">@' + p2 + '</a>';
  });
  return out;
}
var COMM_TAG = '';
function openTagFeed(tag) {
  COMM_TAG = String(tag || '');
  var box = $('commList'); if (!box) return;
  box.innerHTML = '<div class="tgbar"><span>#' + E(COMM_TAG) + '</span><button id="tgX" aria-label="close">' + IC.close(15) + '</button></div><div id="tgList"></div>';
  var x = $('tgX'); if (x) x.onclick = function () { COMM_TAG = ''; loadCommunity(COMM_SPACE); };
  var tl = $('tgList'); if (!tl) return;
  tl.innerHTML = '';
  api('/api/community?space=' + COMM_SPACE + '&tag=' + encodeURIComponent(COMM_TAG)).then(function (r) {
    if (!r.ok) { tl.innerHTML = '<div class="empty"><b>' + E(LANG === 'ar' ? 'تعذّر التحميل' : 'Could not load') + '</b></div>'; return; }
    var ps = r.d.posts || [];
    if (!ps.length) {
      tl.innerHTML = '<div class="empty"><div class="ico">' + ST('<path d="M9.5 3.5 7.5 20.5M16.5 3.5l-2 17M4 8.5h16M3.4 15.5h16"/>', 46, 2) + '</div><b>#' + E(COMM_TAG) + '</b><p>' + E(LANG === 'ar' ? 'لا توجد منشورات بهذا الهاشتاج بعد' : 'No posts with this hashtag yet') + '</p></div>';
      return;
    }
    paintCommPosts(ps, tl);
  });
}
function commAnonColor(c) { return ['#3f8ef0', '#0f9e8f', '#8b5cf6', '#e0703c', '#c2417f', '#4a6b8a'][(c || 0) % 6]; }
function commReplyRow(r, canDel) {
  var a = r.anon || { label: 'Anonymous', color: 0 };
  return '<div class="crep" data-reply="' + r.id + '"><div class="cav sm" style="background:' + commAnonColor(a.color) + '">?</div>' +
    '<div class="cbody"><b>' + E(a.label) + '</b><span>' + richTxt(r.body) + '</span>' +
    '<i>' + E(ago(r.created_at)) + '</i></div>' +
    (canDel ? '<button class="cdel" data-delrep="' + r.id + '">' + IC.trash(14) + '</button>' : '') + '</div>';
}
function commCard(p) {
  var a = p.anon || { label: (LANG === 'ar' ? 'مجهول' : 'Anonymous'), color: 0 };
  var canDel = p.mine || (ME && ME.is_admin);
  var named = !!(p.author && p.author.name);
  var who = named ? p.author.name : a.label;
  var avH = named
    ? (p.author.avatar_id ? '<img src="/api/photo?id=' + p.author.avatar_id + '" alt="">' : E(String(p.author.name).slice(0, 1)))
    : '?';
  var avS = named ? '' : ' style="background:' + commAnonColor(a.color) + '"';
  var h = '<div class="cpost" data-post="' + p.id + '">' +
    '<div class="crow2"><div class="cav"' + avS + '>' + avH + '</div>' +
    '<div class="cwho"><b>' + E(who) + (named ? ' <span class="cuname" dir="ltr">@' + E(p.author.username) + '</span>' : '') + '</b><span>' + (p.space ? '<i class="csp">' + E(p.space === 'guys' ? (LANG === 'ar' ? 'شباب' : 'Guys') : (LANG === 'ar' ? 'بنات' : 'Girls')) + '</i>' : '') + E(ago(p.created_at)) + (p.mine ? (LANG === 'ar' ? ' · أنت' : ' · you') : '') + '</span></div>' +
    (canDel ? '<button class="cdel" data-delpost="' + p.id + '">' + IC.trash(15) + '</button>' : '') + '</div>';
  if (p.body) h += '<p class="ctext">' + richTxt(p.body) + '</p>';
  if (p.photo_id) h += '<img class="cphoto" src="/api/photo?id=' + p.photo_id + '" alt="" loading="lazy" decoding="async">';
  if (p.poll && p.poll.options && p.poll.options.length) {
    var ptot = 0, pi, pj;
    for (pi = 0; pi < p.poll.counts.length; pi++) ptot += p.poll.counts[pi];
    h += '<div class="poll cpoll"><b>' + E(p.poll.question) + '</b>';
    for (pj = 0; pj < p.poll.options.length; pj++) {
      var pn = p.poll.counts[pj] || 0, ppc = ptot ? Math.round(pn * 100 / ptot) : 0;
      h += '<button class="popt' + (p.poll.my === pj ? ' mine' : '') + '" data-vote="' + p.id + '" data-opt="' + pj + '">' +
        '<span class="pfill" style="width:' + ppc + '%"></span><span class="ptxt">' + E(p.poll.options[pj]) + '</span><span class="pn">' + pn + '</span></button>';
    }
    h += '<div class="pfoot">' + ptot + ' ' + E(LANG === 'ar' ? 'صوت' : 'votes') + '</div></div>';
  }
  h += '<div class="cacts"><button data-like="' + p.id + '" class="cact' + (p.liked ? ' on' : '') + '">' + IC.heart(15) + '<span>' + (p.likes || 0) + '</span></button>' +
    '<button data-sharepost="' + p.id + '" class="cact">' + F('<path d="M4 12.6V19a1.6 1.6 0 0 0 1.6 1.6h12.8A1.6 1.6 0 0 0 20 19v-6.4"/><path d="M12 3.6v10.8"/><path d="m7.9 7.7 4.1-4.1 4.1 4.1"/>',15) + '</button>' +
    (p.can_dm ? '<button data-dm="' + E(p.author.username) + '" class="cact dmbtn">' + IC.chat(15) + '<span>خاص</span></button>' : '') +
    '<button data-replyto="' + p.id + '" class="cact">' + IC.chat(15) + '<span>' + ((p.replies || []).length) + '</span></button>' +
    (p.mine ? '' : '<button data-reppost="' + p.id + '" class="cact">' + IC.close(14) + '</button>') + '</div>';
  if ((p.replies || []).length) {
    h += '<div class="creps">';
    for (var i = 0; i < p.replies.length; i++) {
      var r = p.replies[i];
      h += commReplyRow(r, r.mine || (ME && ME.is_admin));
    }
    h += '</div>';
  }
  h += '<div class="crepbox hidden" data-repbox="' + p.id + '"><input class="inp" maxlength="500" placeholder="Write a reply"><button class="mini" data-sendrep="' + p.id + '">Reply</button></div>';
  return h + '</div>';
}
var COMM_PS = [];
function paintCommPosts(ps, box) {
  if (!box) return;
  COMM_PS = ps || [];
  if (!ps.length) {
    box.innerHTML = '<div class="empty"><div class="ico">' + IC.people(46) + '</div><b>' + E(t('community.emptyTitle')) + '</b><p>' + E(t('community.emptyBody')) + '</p></div>';
    return;
  }
  var h = '', i;
  for (i = 0; i < ps.length; i++) h += commCard(ps[i]);
  box.innerHTML = h;
  bindComm(box);
}
function bindComm(box) {
  var like = box.querySelectorAll('[data-like]');
  for (var i = 0; i < like.length; i++) {
    like[i].onclick = function () {
      var id = Number(this.getAttribute('data-like'));
      var on = this.className.indexOf('on') >= 0;
      var el = this;
      api('/api/community', { action: on ? 'unlike' : 'like', post_id: id }).then(function (r) {
        if (!r.ok) { toast(t('common.error')); return; }
        el.className = 'cact' + (r.d.liked ? ' on' : '');
        var n = el.querySelector('span'); if (n) n.textContent = fmtShort(r.d.likes);
      });
    };
  }
  var rt = box.querySelectorAll('[data-replyto]');
  for (var j = 0; j < rt.length; j++) {
    rt[j].onclick = function () {
      var id = this.getAttribute('data-replyto');
      var rb = box.querySelector('[data-repbox="' + id + '"]');
      if (!rb) return;
      rb.className = 'crepbox' + (rb.className.indexOf('hidden') >= 0 ? '' : ' hidden');
      var inp = rb.querySelector('input'); if (inp) inp.focus();
    };
  }
  var sr = box.querySelectorAll('[data-sendrep]');
  for (var k = 0; k < sr.length; k++) {
    sr[k].onclick = function () {
      var id = Number(this.getAttribute('data-sendrep'));
      var rb = box.querySelector('[data-repbox="' + id + '"]');
      var inp = rb && rb.querySelector('input');
      var v = inp ? inp.value.trim() : '';
      if (!v) { toast(LANG === 'ar' ? 'اكتب الرد الأول' : 'Write a reply first'); return; }
      api('/api/community', { action: 'reply', post_id: id, space: COMM_SPACE, body: v }).then(function (r) {
        if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
        loadCommunity(COMM_SPACE);
      });
    };
  }
  var vt = box.querySelectorAll('[data-vote]');
  for (var zv = 0; zv < vt.length; zv++) {
    vt[zv].onclick = function () {
      var pid = Number(this.getAttribute('data-vote')), opt = Number(this.getAttribute('data-opt'));
      var self = this;
      api('/api/community', { action: 'vote', post_id: pid, opt: opt }).then(function (r) {
        if (!r.ok) { toast(t('common.error')); return; }
        var card = self.parentNode ? self.parentNode : null;
        var btns = card ? card.querySelectorAll('[data-vote]') : [];
        var tot = 0, i;
        for (i = 0; i < r.d.poll.counts.length; i++) tot += r.d.poll.counts[i];
        for (i = 0; i < btns.length; i++) {
          var n = r.d.poll.counts[i] || 0, pc = tot ? Math.round(n * 100 / tot) : 0;
          btns[i].className = 'popt' + (r.d.poll.my === i ? ' mine' : '');
          var f = btns[i].querySelector('.pfill'); if (f) f.style.width = pc + '%';
          var nn = btns[i].querySelector('.pn'); if (nn) nn.textContent = n;
        }
        var foot = card ? card.querySelector('.pfoot') : null;
        if (foot) foot.textContent = tot + ' ' + (LANG === 'ar' ? 'صوت' : 'votes');
      });
    };
  }
  var tgs = box.querySelectorAll('[data-tag]');
  for (var zt = 0; zt < tgs.length; zt++) {
    tgs[zt].onclick = function (ev) { if (ev) ev.preventDefault(); openTagFeed(this.getAttribute('data-tag')); };
  }
  var mns = box.querySelectorAll('[data-mn]');
  for (var zm = 0; zm < mns.length; zm++) {
    mns[zm].onclick = function (ev) { if (ev) ev.preventDefault(); openUser(this.getAttribute('data-mn')); };
  }
  var dms = box.querySelectorAll('[data-dm]');
  for (var zd = 0; zd < dms.length; zd++) {
    dms[zd].onclick = function () { openChat(null, this.getAttribute('data-dm')); };
  }
  var sp = box.querySelectorAll('[data-sharepost]');
  for (var z2 = 0; z2 < sp.length; z2++) {
    sp[z2].onclick = function () {
      var sid = Number(this.getAttribute('data-sharepost'));
      var hit = null;
      for (var zi = 0; zi < COMM_PS.length; zi++) { if (Number(COMM_PS[zi].id) === sid) hit = COMM_PS[zi]; }
      if (hit) openPostShare(hit);
    };
  }
  var rp = box.querySelectorAll('[data-reppost]');
  for (var z = 0; z < rp.length; z++) {
    rp[z].onclick = function () { reportSheet('cpost', Number(this.getAttribute('data-reppost')), (LANG === 'ar' ? 'بلاغ عن منشور في المجتمع' : 'Community post')); };
  }
  var dp = box.querySelectorAll('[data-delpost]');
  for (var m = 0; m < dp.length; m++) {
    dp[m].onclick = function () {
      var pid = Number(this.getAttribute('data-delpost'));
      askSheet(LANG === 'ar' ? 'تحذف المنشور وكل ردوده؟' : 'Delete this post and its replies?', function () {
        api('/api/community', { action: 'del', post_id: pid }).then(function () { loadCommunity(COMM_SPACE); });
      });
    };
  }
  var dr = box.querySelectorAll('[data-delrep]');
  for (var q = 0; q < dr.length; q++) {
    dr[q].onclick = function () {
      var rid = Number(this.getAttribute('data-delrep'));
      askSheet(LANG === 'ar' ? 'تحذف الرد ده؟' : 'Delete this reply?', function () {
        api('/api/community', { action: 'del', reply_id: rid }).then(function () { loadCommunity(COMM_SPACE); });
      });
    };
  }
}
function openPostShare(p) {
  var ar = LANG === 'ar';
  var txt = (ar ? 'منشور من المجتمع: ' : 'Community post: ') + '«' + String(p.body || '').slice(0, 140) + '»';
  var h = sheetHead(ar ? 'مشاركة المنشور' : 'Share post') + '<div class="sbody">';
  if (CHATS && CHATS.length) {
    h += '<div class="rShareLbl">' + E(ar ? 'ابعت لمحادثة' : 'Send to a chat') + '</div><div class="rShareList">';
    for (var i = 0; i < Math.min(CHATS.length, 8); i++) {
      var c = CHATS[i];
      if (!c || !c.username) continue;
      h += '<button class="rShareIt" data-pshare="' + c.id + '">' + avHTML(c.name, c.username, c.avatar_id, 'xs') + '<span>' + E(c.name) + '</span></button>';
    }
    h += '</div>';
  }
  h += '</div>';
  openSheet(h); bindSheetClose();
  var its = document.querySelectorAll('#sheet [data-pshare]');
  for (var j = 0; j < its.length; j++) {
    its[j].onclick = function () {
      var cid = Number(this.getAttribute('data-pshare'));
      api('/api/chat', { id: cid, body: txt }).then(function (r) {
        if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
        closeSheet();
        toast(ar ? 'المنشور اتبعت' : 'Post sent');
      });
    };
  }
}
function loadCommunity(space) {
  loadChannels(); renderCommSegs(); renderCommBox();
  var cb = $('commList');
  if (cb) { var cached = cacheGet('kc_comm_' + space); if (cached) paintCommPosts(cached, cb); }
  api('/api/community?space=' + space).then(function (r) {
    var box = $('commList'); if (!box) return;
    if (!r.ok) {
      box.innerHTML = '<div class="empty"><div class="ico">' + IC.people(46) + '</div><b>' + E(LANG === 'ar' ? 'لا توجد منشورات بعد' : 'Nothing here yet') + '</b><p>' + E(LANG === 'ar' ? 'تعذّر تحميل المنشورات. جرّب تاني.' : 'Could not load posts. Try again.') + '</p><button class="btn" id="commRetry" style="margin-top:12px;max-width:220px">' + E(LANG === 'ar' ? 'إعادة المحاولة' : 'Try again') + '</button></div>';
      var rb0 = $('commRetry'); if (rb0) rb0.onclick = function () { loadCommunity(space); };
      return;
    }
    var ps = r.d.posts || [];
    cacheSet('kc_comm_' + space, ps);
    paintCommPosts(ps, box);
  });
}

/* ---------- message search ---------- */
function openReelById(id) {
  show('s-reels');
  var f0 = $('reelsFeed');
  if (f0 && !f0.__bound) { f0.__bound = 1; f0.onclick = reelTap; f0.addEventListener('scroll', reelScroll, { passive: true }); }
  var pb = $('reelPost'); if (pb) pb.onclick = openReelPost;
  var svb = $('reelSaved'); if (svb) svb.onclick = function () { REELS.onlySaved = !REELS.onlySaved; paintReels(); };
  var go = function () {
    var f = $('reelsFeed');
    var el = f && f.querySelector('[data-rid="' + id + '"]');
    if (f && el) { f.scrollTop = el.offsetTop; sizeReels(); }
    else toast(LANG === 'ar' ? 'هذا الريل غير متاح' : 'That reel is not available');
  };
  if (REELS.loaded && REELS.list.length) go(); else loadReels(go);
}
function fmtShort(n) {
  var x = Number(n) || 0;
  var ar = (typeof LANG !== 'undefined' && LANG === 'ar');
  function one(v) { var s = (Math.floor(v * 10) / 10).toFixed(1); if (s.slice(-2) === '.0') s = s.slice(0, -2); return s; }
  if (x >= 1000000) return one(x / 1000000) + (ar ? ' مليون' : 'M');
  if (x >= 1000) return one(x / 1000) + (ar ? ' ألف' : 'K');
  return String(x);
}
function fmtN(n) { return fmtShort(n); }
function paintFind(v) {
  var f = $('findResults'); if (!f) return;
  api('/api/search?q=' + encodeURIComponent(v)).then(function (r) {
    if (!r.ok) { f.innerHTML = ''; return; }
    var d = r.d || {};
    var us = d.users || [], ps = d.posts || [], rs = d.reels || [];
    if (!us.length && !ps.length && !rs.length) { f.innerHTML = ''; return; }
    var ar = LANG === 'ar', h = '', i;
    if (us.length) {
      h += '<div class="sect">' + E(ar ? 'الناس' : 'People') + '</div>';
      for (i = 0; i < us.length; i++) {
        var u = us[i];
        h += '<div class="row" data-pu="' + E(u.username) + '">' + avHTML(u.name, u.username, u.avatar_id, 'sm') +
          '<div class="mid"><div class="top"><b>' + E(u.name) + '</b></div><div class="bot"><span class="prev" dir="ltr">@' + E(u.username) + '</span></div></div></div>';
      }
    }
    if (ps.length) {
      h += '<div class="sect">' + E(ar ? 'المنشورات' : 'Posts') + '</div>';
      for (i = 0; i < ps.length; i++) {
        var p2 = ps[i];
        h += '<div class="row" data-ps="' + E(p2.space) + '"><div class="av sm" style="background:var(--grad-soft);color:#fff">' + IC.people(16) + '</div>' +
          '<div class="mid"><div class="top"><b>' + E(ar ? 'منشور' : 'Post') + '</b><span class="tm">' + E(ago(p2.created_at)) + '</span></div>' +
          '<div class="bot"><span class="prev">' + E((p2.body || '').slice(0, 90)) + '</span></div></div></div>';
      }
    }
    if (rs.length) {
      h += '<div class="sect">' + E(ar ? 'الريلز' : 'Reels') + '</div>';
      for (i = 0; i < rs.length; i++) {
        var r2 = rs[i];
        h += '<div class="row" data-pr="' + r2.id + '"><div class="av sm" style="background:var(--grad-soft);color:#fff">' + IC.play(16) + '</div>' +
          '<div class="mid"><div class="top"><b>' + E(r2.name) + '</b><span class="tm">' + E(reelSrcLabel(r2.src)) + '</span></div>' +
          '<div class="bot"><span class="prev">' + E((r2.caption || (ar ? 'ريل بلا وصف' : 'Reel'))) + '</span></div></div></div>';
      }
    }
    f.innerHTML = h;
    var bs = f.querySelectorAll('[data-pu]');
    for (i = 0; i < bs.length; i++) bs[i].onclick = function () { openUser(this.getAttribute('data-pu')); };
    var bp = f.querySelectorAll('[data-ps]');
    for (i = 0; i < bp.length; i++) bp[i].onclick = function () { openCommunity(this.getAttribute('data-ps')); };
    var br = f.querySelectorAll('[data-pr]');
    for (i = 0; i < br.length; i++) br[i].onclick = function () { openReelById(Number(this.getAttribute('data-pr'))); };
  });
}
function paintTrending() {
  var fr = $('findResults'); if (!fr) return;
  api('/api/tags').then(function (r) {
    var tags = (r.ok && r.d && r.d.tags) || [];
    var ar = LANG === 'ar';
    if (!tags.length) { fr.innerHTML = ''; return; }
    var h = '<div class="sect">' + E(ar ? 'الترند الآن' : 'Trending now') + '</div><div class="trendwrap">';
    for (var i = 0; i < tags.length; i++) {
      h += '<button class="trendchip" data-tag="' + E(tags[i].tag) + '"><b>#' + E(tags[i].tag) + '</b><small>' + E(String(tags[i].n)) + '</small></button>';
    }
    h += '</div>';
    fr.innerHTML = h;
    var bs = fr.querySelectorAll('[data-tag]');
    for (var j = 0; j < bs.length; j++) {
      bs[j].onclick = function () {
        var inp = $('qMsgs'); if (!inp) return;
        inp.value = '#' + this.getAttribute('data-tag');
        inp.dispatchEvent(new Event('input'));
      };
    }
  });
}

var QV = { rec: null, on: false };
function searchVoice() {
  var ar0 = LANG === 'ar';
  var inp = $('qMsgs');
  if (!inp) return;
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { toast(ar0 ? 'جهازك لا يدعم البحث بالصوت' : 'Voice search is not supported here'); return; }
  var btn = $('qMic');
  if (QV.on) { try { QV.rec && QV.rec.stop(); } catch (e) {} QV.on = false; if (btn) btn.classList.remove('on'); return; }
  try {
    QV.rec = new SR();
    QV.rec.lang = 'ar-EG';
    QV.rec.continuous = false;
    QV.rec.interimResults = false;
    QV.rec.onstart = function () { QV.on = true; if (btn) btn.classList.add('on'); toast(ar0 ? 'تحدث الآن…' : 'Listening…'); };
    QV.rec.onresult = function (e) {
      var txt = (e.results && e.results[0] && e.results[0][0] && e.results[0][0].transcript) || '';
      txt = String(txt).replace(/\s+/g, ' ').trim();
      if (!txt) return;
      inp.value = txt;
      inp.dispatchEvent(new Event('input'));
    };
    QV.rec.onerror = function (ev) {
      QV.on = false; if (btn) btn.classList.remove('on');
      var code = ev && ev.error;
      if (code === 'not-allowed' || code === 'service-not-allowed') toast(ar0 ? 'لازم تسمح للميكروفون من إعدادات المتصفح' : 'Allow the microphone first');
      else if (code === 'no-speech') toast(ar0 ? 'لم أسمع شيئًا، حاول مرة أخرى' : 'Heard nothing, try again');
      else toast(ar0 ? 'لا أستطيع السماع الآن' : 'Cannot listen now');
    };
    QV.rec.onend = function () { QV.on = false; if (btn) btn.classList.remove('on'); };
    QV.rec.start();
  } catch (e) { QV.on = false; if (btn) btn.classList.remove('on'); toast(ar0 ? 'لا أستطيع السماع الآن' : 'Cannot listen now'); }
}
function gsMark(text, q) {
  var s = String(text == null ? '' : text);
  var i = s.toLowerCase().indexOf(String(q).toLowerCase());
  if (i < 0) return E(s.slice(0, 140));
  var a = Math.max(0, i - 24), b = Math.min(s.length, i + q.length + 60);
  return E((a > 0 ? '… ' : '') + s.slice(a, i)) + '<mark class="hl">' + E(s.slice(i, i + q.length)) + '</mark>' +
    E(s.slice(i + q.length, b) + (b < s.length ? ' …' : ''));
}
function gsChats(q) {
  var ar = LANG === 'ar', s = q.toLowerCase(), out = [], i;
  for (i = 0; i < CHATS.length && out.length < 8; i++) {
    var c = CHATS[i];
    var hay = (String(c.name || '') + ' ' + String(c.username || '') + ' ' + String(c.last_body || '')).toLowerCase();
    if (hay.indexOf(s) >= 0) out.push({ g: 0, id: c.id, name: c.name, username: c.username, avatar_id: c.avatar_id, sub: (function(){ try { return taminPreview(c.last_body || '') || c.last_body || ''; } catch (e) { return c.last_body || ''; } })() });
  }
  for (i = 0; i < GROUPS.length && out.length < 8; i++) {
    var gg = GROUPS[i];
    if (String(gg.name || '').toLowerCase().indexOf(s) >= 0) out.push({ g: 1, id: gg.id, name: gg.name, sub: ar ? 'جروب' : 'Group' });
  }
  return out;
}
var GSQ = '';
function gsBind(out) {
  var i, bs;
  bs = out.querySelectorAll('[data-gc]');
  for (i = 0; i < bs.length; i++) bs[i].onclick = function () {
    if (this.getAttribute('data-gk') === '1') openGroup(Number(this.getAttribute('data-gc'))); else openChat(Number(this.getAttribute('data-gc')));
  };
  bs = out.querySelectorAll('[data-pu]');
  for (i = 0; i < bs.length; i++) bs[i].onclick = function () { openUser(this.getAttribute('data-pu')); };
  bs = out.querySelectorAll('[data-oc]');
  for (i = 0; i < bs.length; i++) bs[i].onclick = function () { openChat(Number(this.getAttribute('data-oc'))); };
  bs = out.querySelectorAll('[data-og]');
  for (i = 0; i < bs.length; i++) bs[i].onclick = function () { openGroup(Number(this.getAttribute('data-og'))); };
  bs = out.querySelectorAll('[data-pr]');
  for (i = 0; i < bs.length; i++) bs[i].onclick = function () { openReelById(Number(this.getAttribute('data-pr'))); };
  bs = out.querySelectorAll('[data-ps]');
  for (i = 0; i < bs.length; i++) bs[i].onclick = function () { openCommunity(this.getAttribute('data-ps')); };
}
function paintGSearch(q, d, pending) {
  var out = $('msgResults'); if (!out) return;
  var ar = LANG === 'ar', h = '', i;
  function head(label, n) { return '<div class="sect">' + E(label) + '<span class="gsc">' + E(String(n)) + '</span></div>'; }
  var chats = gsChats(q);
  if (chats.length) {
    h += head(ar ? 'المحادثات' : 'Chats', chats.length);
    for (i = 0; i < chats.length; i++) {
      var c = chats[i];
      h += '<div class="row" data-gc="' + c.id + '" data-gk="' + c.g + '">' +
        (c.g ? '<div class="av sm" style="background:var(--grad-soft);color:#fff">' + IC.people(16) + '</div>' : avHTML(c.name, c.username, c.avatar_id, 'sm')) +
        '<div class="mid"><div class="top"><b>' + gsMark(c.name, q) + '</b></div>' +
        '<div class="bot"><span class="prev">' + E(String(c.sub || '').slice(0, 70)) + '</span></div></div></div>';
    }
  }
  var people = (d && d.people) || [], msgs = (d && d.messages) || [], reels = (d && d.reels) || [], posts = (d && d.posts) || [];
  if (people.length) {
    h += head(ar ? 'الناس' : 'People', people.length);
    for (i = 0; i < people.length; i++) {
      var u = people[i];
      h += '<div class="row" data-pu="' + E(u.username) + '">' + avHTML(u.name, u.username, u.avatar_id, 'sm') +
        '<div class="mid"><div class="top"><b>' + gsMark(u.name, q) + '</b></div>' +
        '<div class="bot"><span class="prev" dir="ltr">@' + gsMark(u.username, q) + '</span></div></div></div>';
    }
  }
  if (msgs.length) {
    h += head(ar ? 'الرسايل' : 'Messages', msgs.length);
    for (i = 0; i < msgs.length; i++) {
      var m = msgs[i];
      var attr = m.kind === 'g' ? ' data-og="' + m.group_id + '"' : ' data-oc="' + m.chat_id + '"';
      var av = m.kind === 'g'
        ? '<div class="av sm" style="background:var(--grad-soft);color:#fff">' + IC.people(16) + '</div>'
        : avHTML(m.name, m.username, m.avatar_id, 'sm');
      var who = m.kind === 'g' ? (m.sender || '') + ' · ' + (m.name || '') : (m.mine ? t('search.you') : '');
      h += '<div class="row"' + attr + '>' + av +
        '<div class="mid"><div class="top"><b>' + E(m.name || '') + '</b><span class="tm">' + E(ago(m.created_at)) + '</span></div>' +
        '<div class="bot"><span class="prev">' + (who ? E(who) + ' ' : '') + gsMark(m.body, q) + '</span></div></div></div>';
    }
  }
  if (reels.length) {
    h += head(ar ? 'الريلز' : 'Reels', reels.length);
    for (i = 0; i < reels.length; i++) {
      var r2 = reels[i];
      h += '<div class="row" data-pr="' + r2.id + '"><div class="av sm" style="background:var(--grad-soft);color:#fff">' + IC.play(16) + '</div>' +
        '<div class="mid"><div class="top"><b>' + E(r2.name) + '</b><span class="tm">' + E(reelSrcLabel(r2.src)) + '</span></div>' +
        '<div class="bot"><span class="prev">' + gsMark(r2.caption || (ar ? 'ريل بلا وصف' : 'Reel'), q) + '</span></div></div></div>';
    }
  }
  if (posts.length) {
    h += head(ar ? 'المنشورات' : 'Posts', posts.length);
    for (i = 0; i < posts.length; i++) {
      var p2 = posts[i];
      h += '<div class="row" data-ps="' + E(p2.space) + '">' +
        (p2.name ? avHTML(p2.name, p2.username, p2.avatar_id, 'sm') : '<div class="av sm" style="background:var(--grad-soft);color:#fff">' + IC.people(16) + '</div>') +
        '<div class="mid"><div class="top"><b>' + E(p2.name || (ar ? 'منشور' : 'Post')) + '</b><span class="tm">' + E(ago(p2.created_at)) + '</span></div>' +
        '<div class="bot"><span class="prev">' + gsMark(p2.body, q) + '</span></div></div></div>';
    }
  }
  if (!h) {
    out.innerHTML = pending
      ? '<div class="hint">' + E(ar ? 'بيدوّر…' : 'Searching…') + '</div>'
      : '<div class="hint">' + E(ar ? 'لا توجد نتائج لـ «' + q + '»' : 'Nothing found for “' + q + '”') + '</div>';
    return;
  }
  out.innerHTML = h;
  gsBind(out);
}
function renderSearchScreen() {
  var inp = $('qMsgs'), out = $('msgResults');
  if (!inp || !out) return;
  out.innerHTML = '<div class="hint">' + E(t('search.hint')) + '</div>';
  var fr = $('findResults'); if (fr) fr.innerHTML = '';
  paintTrending();
  inp.oninput = function () {
    var v = inp.value.trim();
    clearTimeout(QT);
    if (v.length < 2) {
      GSQ = '';
      out.innerHTML = '<div class="hint">' + E(t('search.hint')) + '</div>';
      if (fr) fr.innerHTML = '';
      paintTrending();
      return;
    }
    if (fr) fr.innerHTML = '';
    GSQ = v;
    paintGSearch(v, null, true);
    QT = setTimeout(function () {
      var mine = v;
      api('/api/gsearch?q=' + encodeURIComponent(v)).then(function (r) {
        if (mine !== GSQ) return;
        paintGSearch(mine, r.ok ? (r.d || {}) : {}, false);
      }, function () {
        if (mine !== GSQ) return;
        paintGSearch(mine, {}, false);
      });
    }, 200);
  };
}

function themePicker() {
  var h = sheetHead(t('profile.theme'));
  h += '<div class="themegrid">';
  for (var i = 0; i < THEMES6.length; i++) {
    var k = THEMES6[i][0];
    h += '<button data-tp="' + k + '" class="' + (THEME === k ? 'on' : '') + '" style="background:' + THEME_GRAD[k] + '"><i></i><span>' + E(t(THEMES6[i][1])) + '</span></button>';
  }
  h += '</div>';
  openSheet(h); bindSheetClose();
  var bs = $('sheet').querySelectorAll('[data-tp]');
  for (var j = 0; j < bs.length; j++) {
    bs[j].onclick = function () {
      var k = this.getAttribute('data-tp');
      applyTheme(k);
      api('/api/profile', { theme: k }).then(function (r) {
        if (r.ok) { ME.theme = k; toast(t('profile.saved')); }
      });
      closeSheet(); renderProfile();
    };
  }
}
var THEME_GRAD = {
  teal: 'linear-gradient(135deg,#0ea5a4,#5b7cfa 55%,#8b5cf6)',
  blue: 'linear-gradient(135deg,#06b6d4,#3b82f6 55%,#6366f1)',
  sunset: 'linear-gradient(135deg,#f59e0b,#fb7185 55%,#f43f5e)',
  emerald: 'linear-gradient(135deg,#14b8a6,#10b981 55%,#22c55e)',
  royal: 'linear-gradient(135deg,#6d28d9,#7c3aed 55%,#a855f7)',
  rose: 'linear-gradient(135deg,#fb7185,#e11d48 55%,#be123c)'
};
function fsGet() { try { return localStorage.getItem('kc_fs') || 'n'; } catch (e) { return 'n'; } }
function applyFs() { try { var v = fsGet(); document.body.classList.remove('fs-s', 'fs-n', 'fs-l'); document.body.classList.add('fs-' + v); } catch (e) {} }
function fsName() { var v = fsGet(); return v === 'l' ? 'كبير' : (v === 's' ? 'صغير' : 'عادي'); }
function fsSheet() {
  var cur = fsGet();
  var h = sheetHead('حجم الخط');
  h += '<div class="sbody"><p class="note">الخط بيكبر في كل المحادثات.</p>';
  var opts = [['s', 'صغير'], ['n', 'عادي'], ['l', 'كبير']];
  for (var i = 0; i < opts.length; i++) {
    h += '<button class="btn' + (cur === opts[i][0] ? '' : ' ghost') + '" data-fs="' + opts[i][0] + '" style="width:100%;margin-bottom:8px">' + opts[i][1] + '</button>';
  }
  h += '</div>';
  openSheet(h); bindSheetClose();
  var bs = $('sheet').querySelectorAll('[data-fs]');
  for (var j = 0; j < bs.length; j++) bs[j].onclick = function () {
    try { localStorage.setItem('kc_fs', this.getAttribute('data-fs')); } catch (e) {}
    applyFs(); closeSheet(); renderSet(); toast('اتغير حجم الخط');
  };
}
applyFs();
function setDark(on, store) {
  document.body.classList.toggle('dark', !!on);
  if (store) { try { localStorage.setItem('kc_dark', on ? '1' : '0'); } catch (e) {} }
  paintHdrIcons();
  paintTheme(LAST_THEME, LAST_WALL);
  applyAppBg(APP_BG.bg, APP_BG.pat);
  if (CURSCREEN === 's-profile') renderProfile();
}

function loadStickers() {
  if (STK.data) return Promise.resolve(STK.data);
  return fetch('/stickers/manifest.json?v=3', {cache: 'no-store'}).then(function (r) { return r.json(); }).then(function (d) {
    STK.data = d; return d;
  }).catch(function () { return { categories: [], stickers: [] }; });
}

/* ---------- emoji picker ---------- */
var EMOJI_CATS = [
  {k:'smile', n:{en:'Smileys', ar:'وجوه'}, e:'😀 😃 😄 😁 😆 😅 😂 🤣 😊 😇 🙂 😉 😍 🥰 😘 😋 😛 😜 🤪 🤗 🤔 🤨 😐 😴 😌 😎 🥳 😭 😢 😤 😡 🤯 🥺 😱 🤒 🤧 😷'.split(' ')},
  {k:'people', n:{en:'People', ar:'أشخاص'}, e:'👋 🤚 ✋ 🖐 👍 👎 👌 ✌ 🤞 🤟 🤙 👏 🙌 🤝 🙏 💪 🧠 👀 🫶 🫡 🧕 👳 👶 🧑‍💻 👨‍👩‍👧 🙋 🤷 🤦'.split(' ')},
  {k:'love', n:{en:'Love', ar:'حب'}, e:'❤️ 🧡 💛 💚 💙 💜 🖤 🤍 💖 💗 💓 💞 💕 💘 💝 💔 🫂 🌹 🌷 💐 🎀'.split(' ')},
  {k:'food', n:{en:'Food', ar:'أكل'}, e:'☕ 🍵 🥤 🍹 🧃 🍎 🍌 🍉 🍇 🍓 🍒 🥑 🍕 🍔 🌮 🍟 🍰 🧁 🍫 🍬 🍞 🧀'.split(' ')},
  {k:'act', n:{en:'Activity', ar:'نشاط'}, e:'⚽ 🏀 🎾 🏆 🥇 🎯 🎮 🎲 🎸 🎧 🎤 🎬 📸 ✈️ 🚗 ⚡ 🔥 ✨ 🎉 🎊 🌙 ☀️'.split(' ')},
  {k:'sym', n:{en:'Symbols', ar:'رموز'}, e:'✅ ❌ ⭐ 🌟 💯 🔔 💡 📌 📎 🔒 ❓ ❗ ➕ ➖ ⏰ 📅 📍 🎁 🏷 💬 📞'.split(' ')},
  {k:'flags', n:{en:'Flags', ar:'أعلام'}, e:'🇪🇬 🇸🇦 🇦🇪 🇰🇼 🇶🇦 🇯🇴 🇱🇧 🇲🇦 🇹🇳 🇩🇿 🇧🇭 🇴🇲 🇸🇩 🇾🇪 🇵🇸 🇺🇸 🇬🇧 🇫🇷 🇩🇪 🇹🇷'.split(' ')}
];
var EMOJI_KW = {'😀':'smile happy ضحك','😂':'laugh lol ضحك','🤣':'laugh','😍':'love حب','❤️':'heart love قلب','🔥':'fire نار','👍':'like ok تمام','🙏':'thanks شكرا','☕':'coffee قهوة','🎉':'party','🌙':'night ليل','☀️':'sun شمس','💯':'100','😭':'cry عياط','😡':'angry غضب','🙌':'pray','🎁':'gift هدية','✈️':'travel طيران','⚽':'football كورة','📞':'call تليفون','✅':'done تمام','❌':'no','⭐':'star نجمة','💬':'chat','🍕':'pizza','🌹':'rose'};
var EMOJI_HANDS = {'👋':1,'🤚':1,'✋':1,'🖐':1,'👍':1,'👎':1,'👌':1,'✌':1,'🤞':1,'🤟':1,'🤙':1,'👏':1,'🙌':1,'🙏':1,'🙋':1,'🤷':1,'🤦':1,'💪':1};
var TONES = ['', '🏻', '🏼', '🏽', '🏾', '🏿'];
var EMO = {cat:'smile', q:'', tone:0, recent:[]};
try { EMO.recent = JSON.parse(localStorage.getItem('kc_emoji_recent') || '[]') || []; } catch (e) { EMO.recent = []; }

function emojiSheet() {
  var h = sheetHead(LANG === 'ar' ? 'الرموز التعبيرية' : 'Emoji');
  h += '<div class="stksearch"><input id="emQ" placeholder="Search emoji" value="' + E(EMO.q) + '"></div>';
  h += '<div class="emtones" id="emTones"></div>';
  h += '<div class="stkcats" id="emCats"></div>';
  h += '<div class="emgrid" id="emGrid"></div>';
  openSheet(h); bindSheetClose();
  $('emQ').oninput = function () { EMO.q = this.value.trim(); paintEmoji(); };
  paintEmoji();
}
function paintEmoji() {
  var cats = $('emCats'), grid = $('emGrid'), tones = $('emTones');
  if (!cats || !grid) return;
  var h = '', i;
  for (i = 0; i < EMOJI_CATS.length; i++) {
    var c = EMOJI_CATS[i];
    h += '<button data-ec="' + c.k + '" class="' + (EMO.cat === c.k && !EMO.q ? 'on' : '') + '">' + E(LANG === 'ar' ? c.n.ar : c.n.en) + '</button>';
  }
  cats.innerHTML = h;
  var bs = cats.querySelectorAll('[data-ec]');
  for (i = 0; i < bs.length; i++) bs[i].onclick = function () { EMO.cat = this.getAttribute('data-ec'); EMO.q = ''; $('emQ').value = ''; paintEmoji(); };
  if (tones) {
    var th = '<span class="stklbl">' + (LANG === 'ar' ? 'لون البشرة' : 'Skin') + '</span>';
    for (i = 0; i < TONES.length; i++) th += '<button data-tn="' + i + '" class="' + (EMO.tone === i ? 'on' : '') + '">' + (TONES[i] ? '👍' + TONES[i] : '👋') + '</button>';
    tones.innerHTML = th;
    var ts = tones.querySelectorAll('[data-tn]');
    for (i = 0; i < ts.length; i++) ts[i].onclick = function () { EMO.tone = parseInt(this.getAttribute('data-tn'), 10) || 0; paintEmoji(); };
  }
  function btn(e) {
    var v = e + (EMOJI_HANDS[e] && TONES[EMO.tone] ? TONES[EMO.tone] : '');
    return '<button class="embtn" data-em="' + v + '">' + v + '</button>';
  }
  var out = '';
  if (EMO.q) {
    var q = EMO.q.toLowerCase(), found = [];
    for (i = 0; i < EMOJI_CATS.length; i++) {
      var list = EMOJI_CATS[i].e;
      for (var j = 0; j < list.length; j++) {
        var em = list[j], kw = (EMOJI_KW[em] || '') + ' ' + EMOJI_CATS[i].n.en;
        if (kw.toLowerCase().indexOf(q) >= 0) found.push(em);
      }
    }
    out = found.length ? '<div class="emrow">' + found.map(btn).join('') + '</div>' : '<div class="hint">No emoji found</div>';
  } else {
    if (EMO.recent.length) out += '<div class="stkrow"><span class="stklbl">Recent</span>' + EMO.recent.map(btn).join('') + '</div>';
    for (i = 0; i < EMOJI_CATS.length; i++) {
      if (EMOJI_CATS[i].k !== EMO.cat) continue;
      out += '<div class="emrow">' + EMOJI_CATS[i].e.map(btn).join('') + '</div>';
    }
  }
  grid.innerHTML = out;
  var eb = grid.querySelectorAll('[data-em]');
  for (i = 0; i < eb.length; i++) eb[i].onclick = function () { insertEmoji(this.getAttribute('data-em')); };
}
function insertEmoji(em) {
  var el = $('msgInput'); if (!el) return;
  var st = el.selectionStart == null ? el.value.length : el.selectionStart;
  var en = el.selectionEnd == null ? el.value.length : el.selectionEnd;
  el.value = el.value.slice(0, st) + em + el.value.slice(en);
  var pos = st + em.length;
  try { el.setSelectionRange(pos, pos); } catch (e) {}
  el.dispatchEvent(new Event('input', {bubbles: true}));
  el.focus();
  var i = EMO.recent.indexOf(em); if (i >= 0) EMO.recent.splice(i, 1);
  EMO.recent.unshift(em); EMO.recent = EMO.recent.slice(0, 16);
  try { localStorage.setItem('kc_emoji_recent', JSON.stringify(EMO.recent)); } catch (e) {}
}


/* ---------- sticker sound ---------- */
var STK_SOUND = true;
try { STK_SOUND = localStorage.getItem('kc_stk_sound') !== '0'; } catch (e) {}
var STK_AUDIO = null;
function playStickerSfx(id) {
  if (!STK_SOUND) return;
  if (!STK.data) { loadStickers().then(function () { playStickerSfx(id); }); return; }
  var st = stickerById(id);
  if (!st || !st.sfx) return;
  try {
    if (STK_AUDIO) { STK_AUDIO.pause(); STK_AUDIO.currentTime = 0; }
    STK_AUDIO = new Audio(st.sfx);
    STK_AUDIO.volume = 0.85;
    var pr = STK_AUDIO.play();
    if (pr && pr.catch) pr.catch(function () {});
  } catch (e) {}
}
function stickerSoundToggle() {
  STK_SOUND = !STK_SOUND;
  try { localStorage.setItem('kc_stk_sound', STK_SOUND ? '1' : '0'); } catch (e) {}
  var b = $('stkSnd'); if (b) b.textContent = STK_SOUND ? 'الصوت مفتوح' : 'الصوت مقفول';
  toast(STK_SOUND ? 'صوت الملصقات مفعّل' : 'صوت الملصقات مكتوم');
}
function stickerSheet() {
  loadStickers().then(function () {
    var h = sheetHead(t('stk.title'));
    h += '<div class="stksearch"><input id="stkQ" placeholder="' + E(t('stk.search')) + '" value="' + E(STK.q) + '"></div>';
    h += '<div class="stkrow" style="padding:0 18px 8px"><button class="chip" id="stkSnd">' + (STK_SOUND ? 'الصوت مفتوح' : 'الصوت مقفول') + '</button></div>';
    h += '<div class="stkcats" id="stkPacks" style="padding-bottom:4px"></div>';
    h += '<div class="stkcats" id="stkCats"></div>';
    h += '<div class="stkkinds" id="stkKinds"></div>';
    h += '<div class="stkgrid" id="stkGrid"></div>';
    openSheet(h); bindSheetClose();
    $('stkQ').oninput = function () { STK.q = this.value.trim(); paintStickerGrid(); };
    h += '';
    if ($('stkSnd')) $('stkSnd').onclick = stickerSoundToggle;
    paintStickerPacks();
    paintStickerCats();
    paintStickerGrid();
  });
}

/* ---------- personal sticker packs ---------- */
var PST = {list: [], loaded: false};
function loadPersonal(force) {
  if (PST.loaded && !force) return Promise.resolve(PST.list);
  return api('/api/psticker').then(function (r) {
    PST.list = (r.d && r.d.stickers) || [];
    PST.loaded = true;
    return PST.list;
  }).catch(function () { return PST.list; });
}
function addPersonalStickers() {
  var inp = document.createElement('input');
  inp.type = 'file'; inp.accept = 'image/png,image/jpeg,image/webp,image/gif'; inp.multiple = true;
  inp.onchange = function () {
    var files = [].slice.call(inp.files || []).slice(0, 12);
    if (!files.length) return;
    var out = [], done = 0;
    toast('جارٍ إضافة ' + files.length + ' ملصق…');
    files.forEach(function (f) {
      var fr = new FileReader();
      fr.onload = function () {
        out.push({mime: f.type, data: String(fr.result).split(',')[1] || ''});
        if (++done === files.length) {
          api('/api/psticker', {action: 'add', name: (LANG === 'ar' ? 'ملصقاتي' : 'My stickers'), images: out}).then(function (r) {
            if (!r.ok) { toast((r.d && r.d.message) || 'تعذّرت الإضافة'); return; }
            toast('تمت إضافة ' + r.d.added + ' ملصق');
            loadPersonal(true).then(function () { STK.pack = 'mine'; paintStickerPacks(); paintStickerGrid(); });
          });
        }
      };
      fr.onerror = function () { if (++done === files.length) toast('تعذّرت قراءة أحد الملفات'); };
      fr.readAsDataURL(f);
    });
  };
  inp.click();
}
function sendPersonal(photoId) {
  closeSheet();
  sendMsg({psticker: photoId});
}
function deletePersonal(id) {
  askSheet(LANG === 'ar' ? 'تحذف الملصق ده؟' : 'Delete this sticker?', function () {
    api('/api/psticker', {action: 'delete', id: Number(id)}).then(function () {
      loadPersonal(true).then(function () { paintStickerGrid(); });
    });
  });
}
function keepChipVisible(box) {
  if (!box) return;
  var sel = box.querySelector('.on');
  if (!sel) { box.scrollLeft = 0; return; }
  var r = sel.getBoundingClientRect(), br = box.getBoundingClientRect();
  if (r.left < br.left) box.scrollLeft -= (br.left - r.left) + 12;
  else if (r.right > br.right) box.scrollLeft += (r.right - br.right) + 12;
  if (box.scrollLeft < 0) box.scrollLeft = 0;
}
function paintStickerPacks() {
  var box = $('stkPacks'); if (!box) return;
  if (!STK.pack) STK.pack = 'fluent';
  var packs = [['anim', 'متحركة'], ['fluent', 'ثلاثي الأبعاد'], ['mine', 'ملصقاتي'], ['mascot', 'قط لمة'], ['text', 'نص عربي']];
  var h = '';
  for (var i = 0; i < packs.length; i++) {
    h += '<button data-sp="' + packs[i][0] + '" class="' + (STK.pack === packs[i][0] ? 'on' : '') + '">' + E(packs[i][1]) + '</button>';
  }
  h += '<button id="stkAdd" class="stkcred">+ إضافة</button>';
  h += '<button id="stkCredits" class="stkcred">المصادر</button>';
  box.innerHTML = h;
  keepChipVisible(box);
  var bs = box.querySelectorAll('[data-sp]');
  for (var j = 0; j < bs.length; j++) {
    bs[j].onclick = function () { STK.pack = this.getAttribute('data-sp'); paintStickerPacks(); paintStickerGrid(); };
  }
  if ($('stkCredits')) $('stkCredits').onclick = function () { location.href = '/credits.html'; };
  if ($('stkAdd')) $('stkAdd').onclick = addPersonalStickers;
  if (STK.pack === 'mine') loadPersonal(true).then(function () { paintStickerGrid(); });
}
function paintStickerCats() {
  var box = $('stkCats'); if (!box || !STK.data) return;
  if (STK.pack === 'anim') { box.innerHTML = ''; box.style.display = 'none'; }
  else box.style.display = '';
  var h = '';
  for (var i = 0; i < STK.data.categories.length; i++) {
    var c = STK.data.categories[i];
    h += '<button data-sc="' + c.id + '" class="' + (STK.cat === c.id ? 'on' : '') + '">' + E(LANG === 'ar' ? c.ar : c.en) + '</button>';
  }
  box.innerHTML = h;
  var bs = box.querySelectorAll('[data-sc]');
  for (var j = 0; j < bs.length; j++) {
    bs[j].onclick = function () { STK.cat = this.getAttribute('data-sc'); paintStickerCats(); paintStickerGrid(); };
  }
  var kb = $('stkKinds');
  if (kb && (STK.pack === 'fluent' || STK.pack === 'mine' || STK.pack === 'anim')) { kb.innerHTML = ''; kb.style.display = 'none'; }
  else if (kb) { kb.style.display = '';
    kb.innerHTML = '<button data-sk="animated" class="' + (STK.kind === 'animated' ? 'on' : '') + '">' + E(t('stk.animated')) + '</button>' +
      '<button data-sk="static" class="' + (STK.kind === 'static' ? 'on' : '') + '">' + E(t('stk.static')) + '</button>';
    var ks = kb.querySelectorAll('[data-sk]');
    for (var k = 0; k < ks.length; k++) {
      ks[k].onclick = function () { STK.kind = this.getAttribute('data-sk'); paintStickerCats(); paintStickerGrid(); };
    }
  }
}
function stickerById(id) {
  if (!STK.data) return null;
  for (var i = 0; i < STK.data.stickers.length; i++) if (STK.data.stickers[i].id === id) return STK.data.stickers[i];
  return null;
}
function paintStickerGrid() {
  var box = $('stkGrid'); if (!box) return;
  if (STK.pack === 'mine') {
    var ph = '<div class="stkrow"><button class="stkbtn stkaddtile" id="stkAddTile">+</button>';
    for (var q2 = 0; q2 < PST.list.length; q2++) {
      var ps = PST.list[q2];
      ph += '<button class="stkbtn" data-pst="' + ps.id + '" data-photo="' + ps.photo_id + '">' +
        '<img src="/api/photo?id=' + ps.photo_id + '" alt="sticker" loading="lazy">' +
        '<span class="pstdel" data-pdel="' + ps.id + '">×</span></button>';
    }
    ph += '</div>';
    if (!PST.list.length) ph += '<div class="hint">لا توجد ملصقات بعد. اضغط + لإضافة صور من هاتفك، أو حوّل أي صورة في المحادثة إلى ملصق. ملصقاتك خاصة بحسابك.</div>';
    box.innerHTML = ph;
    if ($('stkAddTile')) $('stkAddTile').onclick = addPersonalStickers;
    var sb = box.querySelectorAll('[data-pst]');
    for (var s3 = 0; s3 < sb.length; s3++) {
      sb[s3].onclick = function (ev) {
        var del = ev.target && ev.target.getAttribute && ev.target.getAttribute('data-pdel');
        if (del) { ev.stopPropagation(); deletePersonal(del); return; }
        sendPersonal(Number(this.getAttribute('data-photo')));
      };
    }
    return;
  }
  if (!STK.data) return;
  var list = STK.data.stickers || [], q = STK.q.toLowerCase(), out = [], i;
  if (STK.pack === 'anim' && !q) {
    for (i = 0; i < list.length; i++) if ((list[i].pack || '') === 'anim') out.push(list[i]);
    var ha = '';
    if (!out.length) ha += '<div class="hint">' + E(t('stk.empty')) + '</div>';
    else { ha += '<div class="stkrow stk5">'; for (i = 0; i < out.length; i++) ha += stkBtn(out[i]); ha += '</div>'; }
    box.innerHTML = ha;
    var ba = box.querySelectorAll('[data-stk]');
    for (var ja = 0; ja < ba.length; ja++) ba[ja].onclick = function () { sendSticker(this.getAttribute('data-stk')); };
    return;
  }
  if (q) {
    for (i = 0; i < list.length; i++) {
      var st = list[i];
      if ((st.text || '').toLowerCase().indexOf(q) >= 0 || (st.kw || []).join(' ').toLowerCase().indexOf(q) >= 0) out.push(st);
    }
  } else {
    for (i = 0; i < list.length; i++) {
      var it = list[i];
      var pk = it.pack || 'text';
      if (pk !== STK.pack) continue;
      if (pk === 'text') { if (it.cat === STK.cat && it.kind === STK.kind) out.push(it); }
      else if (it.cat === STK.cat) out.push(it);
    }
  }
  var h = '';
  if (!q && STK.recent.length) {
    var rec = [];
    for (i = 0; i < STK.recent.length && rec.length < 8; i++) { var r = stickerById(STK.recent[i]); if (r) rec.push(r); }
    if (rec.length) {
      h += '<div class="stkrow"><span class="stklbl">' + E(t('stk.recent')) + '</span>';
      for (i = 0; i < rec.length; i++) h += stkBtn(rec[i]);
      h += '</div>';
    }
  }
  if (!out.length) h += '<div class="hint">' + E(t('stk.empty')) + '</div>';
  else {
    h += '<div class="stkrow">';
    for (i = 0; i < out.length; i++) h += stkBtn(out[i]);
    h += '</div>';
  }
  box.innerHTML = h;
  var bs = box.querySelectorAll('[data-stk]');
  for (var j = 0; j < bs.length; j++) {
    bs[j].onclick = function () { sendSticker(this.getAttribute('data-stk')); };
  }
}
function stkBtn(st) {
  return '<button class="stkbtn" data-stk="' + st.id + '"><img src="' + st.src + '" alt="' + E(st.text) + '" loading="lazy"></button>';
}
function sendSticker(id) {
  closeSheet();
  STK.recent = [id].concat(STK.recent.filter(function (x) { return x !== id; })).slice(0, 16);
  try { localStorage.setItem('kc_stk_recent', JSON.stringify(STK.recent)); } catch (e) {}
  playStickerSfx(id);
  sendMsg({ sticker: id });
}

/* ---------- poll sheet ---------- */
function pollSheet() {
  var h = sheetHead(t('poll.title'));
  h += '<div class="sbody"><input id="plQ" maxlength="120" placeholder="' + E(t('poll.question')) + '">';
  h += '<input id="plO1" maxlength="60" placeholder="' + E(t('poll.option')) + ' 1"><input id="plO2" maxlength="60" placeholder="' + E(t('poll.option')) + ' 2"><input id="plO3" maxlength="60" placeholder="' + E(t('poll.option')) + ' 3 (optional)">';
  h += '<button class="btn" id="plGo">' + E(t('poll.send')) + '</button></div>';
  openSheet(h); bindSheetClose();
  $('plGo').onclick = function () {
    var q = ($('plQ').value || '').trim();
    var opts = [$('plO1').value, $('plO2').value, $('plO3').value].map(function (x) { return (x || '').trim(); }).filter(Boolean);
    if (q.length < 3) { toast(t('poll.needQ')); return; }
    if (opts.length < 2) { toast(t('poll.needOpts')); return; }
    closeSheet();
    sendMsg({ body: q, poll: { question: q, options: opts } });
  };
}
function taminPeople() { try { var a = JSON.parse(S('tamin_people') || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
function taminReply() {
  sendMsg({ body: 'tamin:ok' }, function () { toast('ربنا يطمّن قلبك'); });
}
function taminSheet() {
  var picked = taminPeople();
  var h = sheetHead('اطمن عليا');
  h += '<div class="sbody"><p class="note" style="font-size:15px">أرسل رسالة سريعة تطمئن بها من تحب.</p>' +
    '<button class="btn" data-tm="arrived" style="width:100%;margin-bottom:8px">وصلت بالسلامة</button>' +
    '<button class="btn ghost" data-tm="onway" style="width:100%;margin-bottom:12px">أنا في الطريق</button>' +
    '<label class="setrow" style="display:flex;align-items:center;justify-content:space-between;padding:10px 4px"><span>ابعت موقعي معاها</span><input type="checkbox" id="tmLoc" style="width:20px;height:20px"></label>' +
    '<div class="hint" style="margin:10px 0 6px">ناس تتبعتلهم كل مرة</div><div id="tmPeople" style="max-height:34vh;overflow:auto"></div></div>';
  openSheet(h); bindSheetClose();
  var ph = '';
  for (var i = 0; i < CHATS.length; i++) {
    var c = CHATS[i]; if (CUR && c.id === CUR.id) continue;
    ph += '<label class="row" style="margin:0 0 6px"><input type="checkbox" data-tmp="' + c.id + '"' + (picked.indexOf(c.id) >= 0 ? ' checked' : '') + ' style="width:20px;height:20px">' +
      '<div class="mid"><div class="top"><b>' + E(c.name) + '</b></div></div></label>';
  }
  var pb = $('tmPeople');
  if (pb) pb.innerHTML = ph || '<div class="hint">لا توجد محادثات أخرى بعد</div>';
  var btns = $('sheet').querySelectorAll('[data-tm]');
  for (var j = 0; j < btns.length; j++) btns[j].onclick = function () {
    var kind = this.getAttribute('data-tm');
    var loc = $('tmLoc') && $('tmLoc').checked;
    var ids = [], bs = $('tmPeople') ? $('tmPeople').querySelectorAll('[data-tmp]') : [];
    for (var k = 0; k < bs.length; k++) if (bs[k].checked) ids.push(Number(bs[k].getAttribute('data-tmp')));
    api('/api/profile', { settings: { tamin_people: JSON.stringify(ids) } });
    closeSheet();
    sendMsg({ body: 'tamin:' + kind }, function () { toast('اتبعتت، ربنا يطمّنك'); });
    if (loc) sendLocation();
    for (var q = 0; q < ids.length; q++) api('/api/chat', { chat_id: ids[q], body: 'tamin:' + kind });
  };
}
function schedSheet() {
  var h = sheetHead(t('sched.title'));
  var d = new Date(Date.now() + 3600000);
  var val = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  h += '<div class="sbody"><textarea id="scB" maxlength="1000" placeholder="' + E(t('sched.body')) + '"></textarea>' +
    '<input id="scAt" type="datetime-local" value="' + val + '">' +
    '<button class="btn" id="scGo">' + E(t('sched.go')) + '</button>' +
    '<p class="note">' + E(t('sched.note')) + '</p></div>';
  openSheet(h); bindSheetClose();
  $('scGo').onclick = function () {
    var b = ($('scB').value || '').trim();
    var at = new Date($('scAt').value).getTime();
    if (!b) { toast(t('common.error')); return; }
    if (!at || at < Date.now() + 60000) { toast(t('sched.later')); return; }
    closeSheet();
    sendMsg({ body: b, at: at }, function () { loadThread(true); toast(t('sched.pending')); });
  };
}

/* ---------- مشاركة الموقع المباشر ---------- */
var LIVELOC = { id: 0, watch: 0, tick: 0, share: null, last: 0 };
var LIVE_CACHE = {};
function llLeft(ms) {
  ms = Math.max(0, ms);
  var m = Math.ceil(ms / 60000);
  if (m >= 60) { var hh = Math.floor(m / 60), mm = m % 60; return (LANG === 'ar' ? arDigits(hh) : hh) + (LANG === 'ar' ? ' ساعة ' : 'h ') + (LANG === 'ar' ? arDigits(mm) : mm) + (LANG === 'ar' ? ' دقيقة' : 'm'); }
  return (LANG === 'ar' ? arDigits(m) : m) + (LANG === 'ar' ? ' دقيقة' : ' min');
}
function liveBubHTML(m, mine, cls) {
  var id = Number(String(m.body).slice(5));
  var s = LIVE_CACHE[id];
  var live = s ? s.live : true;
  var leftTxt = s ? (s.live ? (LANG === 'ar' ? 'فاضل ' : '') + llLeft(s.left) : (LANG === 'ar' ? 'انتهت المشاركة' : 'Sharing ended')) : (LANG === 'ar' ? 'موقع مباشر' : 'Live location');
  var la = s ? s.lat : 0, lo = s ? s.lon : 0;
  var href = (la || lo) ? 'https://www.google.com/maps?q=' + la + ',' + lo : 'https://www.google.com/maps';
  var h = '<div class="' + cls + ' livebub" data-mid="' + m.id + '">' +
    '<a class="livecard' + (live ? ' on' : '') + '" data-live="' + id + '" href="' + href + '" target="_blank" rel="noopener">' +
    '<span class="livepin">' + F('<path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/>', 24) + '</span>' +
    '<span class="loctx"><b>' + E(LANG === 'ar' ? 'موقع مباشر' : 'Live location') + '</b>' +
    '<small class="liveleft">' + E(leftTxt) + '</small>' +
    '<small>' + E(LANG === 'ar' ? 'اضغط للفتح في الخرائط' : 'Tap to open in maps') + '</small></span>' +
    (live ? '<i class="livedot"></i>' : '') + '</a>' +
    '<span class="mt">' + E(tClock(m.created_at)) + ' ' + tickSVG(m) + '</span></div>';
  if (!s) {
    api('/api/live-loc?id=' + id).then(function (r) {
      if (r.ok && r.d && r.d.share) {
        LIVE_CACHE[id] = r.d.share;
        var c = document.querySelector('.livecard[data-live="' + id + '"]');
        if (c && !r.d.share.live) { c.classList.remove('on'); var t3 = c.querySelector('.liveleft'); if (t3) t3.textContent = LANG === 'ar' ? 'انتهت المشاركة' : 'Sharing ended'; }
        else if (c && r.d.share.live) { var t4 = c.querySelector('.liveleft'); if (t4) t4.textContent = (LANG === 'ar' ? 'فاضل ' : '') + llLeft(r.d.share.left); }
      }
    });
  }
  return h;
}
function liveLocSheet() {
  var ar = LANG === 'ar';
  if (!CUR || !CUR.id) return;
  if (!navigator.geolocation) { toast(ar ? 'جهازك لا يدعم تحديد الموقع' : 'This device has no location'); return; }
  var opts = [[900, ar ? '١٥ دقيقة' : '15 minutes'], [3600, ar ? 'ساعة' : '1 hour'], [28800, ar ? '٨ ساعات' : '8 hours']];
  var h = sheetHead(ar ? 'مشاركة موقعك مباشر' : 'Share live location');
  h += '<div class="sbody"><p class="note">' + E(ar ? 'يتحدث موقعك تلقائيًا في هذه المحادثة، ويتوقف تلقائيًا عند انتهاء الوقت. يمكنك إيقافه في أي وقت.' : 'Your location updates by itself in this chat and stops when the time ends. You can stop it any time.') + '</p>';
  h += '<div class="shlist">';
  for (var i = 0; i < opts.length; i++) h += '<button data-ll="' + opts[i][0] + '"><span>' + E(opts[i][1]) + '</span></button>';
  h += '</div></div>';
  openSheet(h); bindSheetClose();
  var bs = $('sheet').querySelectorAll('[data-ll]');
  for (var j = 0; j < bs.length; j++) {
    bs[j].onclick = function () { var d = Number(this.getAttribute('data-ll')); closeSheet(); setTimeout(function () { liveLocStart(d); }, 220); };
  }
}
function liveLocStart(dur) {
  var ar = LANG === 'ar';
  var isGroup = CUR.type === 'group';
  toast(ar ? 'بنجيب موقعك…' : 'Getting your location…');
  navigator.geolocation.getCurrentPosition(function (pos) {
    api('/api/live-loc', { action: 'start', chat: CUR.id, group: isGroup, dur: dur, lat: pos.coords.latitude, lon: pos.coords.longitude, acc: pos.coords.accuracy }).then(function (r) {
      if (!r.ok || !r.d || !r.d.id) { toast((r.d && r.d.message) || (ar ? 'لا أستطيع بدء المشاركة' : 'Could not start')); return; }
      var id = r.d.id;
      LIVELOC.id = id;
      LIVE_CACHE[id] = { id: id, mine: true, live: true, lat: pos.coords.latitude, lon: pos.coords.longitude, expires_at: r.d.expires_at, left: r.d.expires_at - Date.now() };
      sendMsg({ body: 'live:' + id }, function () { loadThread(true); });
      liveLocWatch();
      liveBarPaint();
    });
  }, function () {
    toast(ar ? 'تعذّر قراءة الموقع. اسمح بالوصول للموقع.' : 'Could not read your location.');
  }, { enableHighAccuracy: true, timeout: 12000, maximumAge: 30000 });
}
function liveLocWatch() {
  if (!LIVELOC.id) return;
  if (LIVELOC.watch) { try { navigator.geolocation.clearWatch(LIVELOC.watch); } catch (e) {} }
  if (!navigator.geolocation || !navigator.geolocation.watchPosition) { liveTickStart(); return; }
  LIVELOC.last = 0;
  LIVELOC.watch = navigator.geolocation.watchPosition(function (pos) {
    var now = Date.now();
    if (now - LIVELOC.last < 15000) return;
    LIVELOC.last = now;
    api('/api/live-loc', { action: 'update', id: LIVELOC.id, lat: pos.coords.latitude, lon: pos.coords.longitude, acc: pos.coords.accuracy }).then(function (r) {
      if (r.d && r.d.code === 'ended') liveLocEndLocal();
      else if (r.ok && r.d && r.d.share) { LIVE_CACHE[LIVELOC.id] = r.d.share; liveBarPaint(); }
    });
  }, function () {}, { enableHighAccuracy: true, maximumAge: 10000, timeout: 30000 });
  liveTickStart();
}
function liveTickStart() {
  if (LIVELOC.tick) return;
  LIVELOC.tick = setInterval(liveTick, 10000);
}
function liveTick() {
  if (!LIVELOC.id && !document.querySelector('.livecard')) { if (LIVELOC.tick) { clearInterval(LIVELOC.tick); LIVELOC.tick = 0; } return; }
  if (!CUR || !CUR.id) return;
  var isGroup = CUR.type === 'group';
  api('/api/live-loc?chat=' + CUR.id + (isGroup ? '&group=1' : '')).then(function (r) {
    var sh = (r.ok && r.d && r.d.share) || null;
    if (sh) {
      LIVE_CACHE[sh.id] = sh;
      var el = document.querySelector('.livecard[data-live="' + sh.id + '"] .liveleft');
      if (el) el.textContent = (LANG === 'ar' ? 'فاضل ' : '') + llLeft(sh.left);
      if (sh.mine && LIVELOC.id && sh.id === LIVELOC.id) { LIVELOC.share = sh; liveBarPaint(); }
    } else if (LIVELOC.id) {
      liveLocEndLocal();
    }
    Object.keys(LIVE_CACHE).forEach(function (k) {
      var c = LIVE_CACHE[k];
      if (c.live && c.expires_at && c.expires_at <= Date.now()) {
        c.live = false;
        var e2 = document.querySelector('.livecard[data-live="' + k + '"]');
        if (e2) { e2.classList.remove('on'); var t2 = e2.querySelector('.liveleft'); if (t2) t2.textContent = LANG === 'ar' ? 'انتهت المشاركة' : 'Sharing ended'; }
      }
    });
  });
}
function liveLocEndLocal() {
  if (LIVELOC.watch) { try { navigator.geolocation.clearWatch(LIVELOC.watch); } catch (e) {} LIVELOC.watch = 0; }
  if (LIVELOC.tick) { clearInterval(LIVELOC.tick); LIVELOC.tick = 0; }
  if (LIVELOC.id) {
    var c = LIVE_CACHE[LIVELOC.id]; if (c) c.live = false;
    var card = document.querySelector('.livecard[data-live="' + LIVELOC.id + '"]');
    if (card) { card.classList.remove('on'); var tl = card.querySelector('.liveleft'); if (tl) tl.textContent = LANG === 'ar' ? 'انتهت المشاركة' : 'Sharing ended'; }
  }
  LIVELOC.id = 0; LIVELOC.share = null;
  liveBarPaint();
}
function liveLocStop() {
  var id = LIVELOC.id;
  if (!id) { liveBarPaint(); return; }
  api('/api/live-loc', { action: 'stop', id: id }).then(function () {
    liveLocEndLocal();
    toast(LANG === 'ar' ? 'أُوقفت مشاركة الموقع' : 'Live location stopped');
    if (CUR && CUR.id) loadThread(true);
  });
}
function liveBarPaint() {
  var bar = document.getElementById('liveBar');
  var on = LIVELOC.id && LIVE_CACHE[LIVELOC.id] && LIVE_CACHE[LIVELOC.id].live;
  var th = document.getElementById('s-thread');
  if (th) th.classList.toggle('liveon', !!on);
  if (!on) { if (bar) bar.remove(); return; }
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'liveBar';
    bar.className = 'livebar';
    var scr = document.getElementById('s-thread');
    if (!scr) return;
    scr.appendChild(bar);
  }
  var left = Math.max(0, (LIVE_CACHE[LIVELOC.id].expires_at || 0) - Date.now());
  bar.innerHTML = '<span class="livedot"></span><span>' + E((LANG === 'ar' ? 'بتشارك موقعك — فاضل ' : 'Sharing — ') + llLeft(left)) + '</span><button id="liveStop">' + E(LANG === 'ar' ? 'إيقاف' : 'Stop') + '</button>';
  var b = document.getElementById('liveStop');
  if (b) b.onclick = liveLocStop;
  if (LIVE_CACHE[LIVELOC.id].expires_at <= Date.now()) { liveLocStop(); }
}

function sendLocation() {
  var ar = LANG === 'ar';
  if (!navigator.geolocation) { toast(ar ? 'هذا الجهاز لا يدعم تحديد الموقع' : 'This device cannot share location'); return; }
  toast(ar ? 'جارٍ تحديد موقعك…' : 'Getting your location…');
  navigator.geolocation.getCurrentPosition(function (pos) {
    var la = pos.coords.latitude, lo = pos.coords.longitude;
    sendMsg({ loc: { lat: la, lng: lo } }, function (d) {
      if (d && d.scheduled) toast(ar ? 'تمت الجدولة' : 'Scheduled');
    });
  }, function () {
    toast(ar ? 'تعذّر قراءة الموقع. اسمح للتطبيق بالوصول للموقع.' : 'Could not read your location. Allow location access.');
  }, { enableHighAccuracy: true, timeout: 12000, maximumAge: 30000 });
}

/* ---------- profile ---------- */
function renderProfile() {
  paintMe();
  var box = $('s-profile'); if (!box || !ME) return;
  var p = ME, ar = LANG === 'ar';
  var link = location.origin + '/' + p.username;
  var h = '<div class="pcard cover">' + coverHTML(p, true) + '<div class="pcbody">' + avHTML(p.name, p.username, p.avatar_id) + '<b>' + E(p.name) + V(p) + '</b><small>' + unameHTML(p.username) + '</small>' +
    '<div class="pstats inline" id="pStats"></div>' + founderTag(p) +
    (p.bio ? '<p>' + E(p.bio) + '</p>' : '') + '</div></div>';
  h += '<div class="hlblock" id="pHL"></div>';
  h += '<div class="plist">' +
    '<button data-p="settings">' + IC.gear(20) + '<span>' + E(ar ? 'الإعدادات' : 'Settings') + '</span><span class="setch">›</span></button>' +
    '</div>';
  h += '<div class="plist"><button data-p="class">' + IC.people(20) + '<span>' + E(ar ? 'لمة الكلية' : 'Your campus') + '</span><span class="setch">›</span></button></div>';
  h += '<div class="plist"><button data-p="share">' + IC.chat(20) + '<span>' + E(ar ? 'رابطك الشخصي' : 'Your link') + '</span><span class="setch">›</span></button></div>';
  h += '<div class="plist"><button data-p="qr"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM19 19h2v2h-2z"/></svg><span>' + E(ar ? 'رمز QR' : 'QR code') + '</span><span class="setch">›</span></button></div>';
  h += '<div class="plist"><button data-p="logout" class="danger">' + IC.logout(20) + '<span>' + E(t('profile.logout')) + '</span></button></div>';
  fillHighlights('pHL', null);
  api('/api/follow').then(function (r) {
    var el = $('pStats'); if (!el || !r.ok) return;
    el.innerHTML = '<span><b>' + fmtN(r.d.followers) + '</b> ' + E(LANG === 'ar' ? 'متابع' : 'followers') + '</span><span><b>' + fmtN(r.d.following) + '</b> ' + E(LANG === 'ar' ? 'أتابع' : 'following') + '</span>';
    wireStats(el, null);
  });
  box.innerHTML = h;
  var bs = box.querySelectorAll('[data-p]');
  for (var i = 0; i < bs.length; i++) {
    bs[i].onclick = function () { profileAction(this.getAttribute('data-p')); };
  }
  var cp = $('pcPick'); if (cp) cp.onclick = pickCover;
  var cd = $('pcDel'); if (cd) cd.onclick = removeCover;
}

/* ---------- لمة الكلية ---------- */
var CLS = {
  unis: ['جامعة القاهرة','عين شمس','الإسكندرية','حلوان','المنصورة','طنطا','الزقازيق','أسيوط','المنيا','قناة السويس','بورسعيد','جنوب الوادي','بنها','كفر الشيخ','دمياط','الأزهر'],
  facs: ['الهندسة','الطب','طب الأسنان','الصيدلة','العلوم','الحاسبات والمعلومات','التجارة','الحقوق','الآداب','التربية','الزراعة','الطب البيطري','الإعلام','الاقتصاد والعلوم السياسية','التمريض','العلاج الطبيعي','الآثار','الألسن'],
  me: { uni: '', fac: '', year: '' },
  same: false,
  loaded: false
};
function clsYearLabel(y) {
  if (!y) return '';
  if (y === 'grad') return LANG === 'ar' ? 'متخرج' : 'Graduated';
  var names = LANG === 'ar' ? ['أولى','تانية','تالتة','رابعة','خامسة','سادسة'] : ['1st','2nd','3rd','4th','5th','6th'];
  return names[Number(y) - 1] || '';
}
function classSheet() {
  var ar = LANG === 'ar';
  api('/api/classmates').then(function (r) {
    if (r.ok && r.d && r.d.me && !CLS.loaded) { CLS.me = r.d.me; CLS.loaded = true; }
    var h = sheetHead(ar ? 'لمة الكلية' : 'Your campus');
    h += '<div class="sbody"><p class="note">' + E(ar ? 'اختر جامعتك وكليتك وسنتك، وسنعرض لك زملاءك على لمة. لا يظهر الزملاء إلا لمن لديه نفس الجامعة والكلية.' : 'Pick your university, faculty and year to find classmates on Lemma.') + '</p></div>';
    h += '<div class="plist">' +
      '<button data-cl="uni"><span>' + E(ar ? 'الجامعة' : 'University') + '</span><b class="clsv">' + E(CLS.me.uni || (ar ? 'اختار' : 'Pick')) + '</b></button>' +
      '<button data-cl="fac"><span>' + E(ar ? 'الكلية' : 'Faculty') + '</span><b class="clsv">' + E(CLS.me.fac || (ar ? 'اختار' : 'Pick')) + '</b></button>' +
      '<button data-cl="year"><span>' + E(ar ? 'السنة' : 'Year') + '</span><b class="clsv">' + E(clsYearLabel(CLS.me.year) || (ar ? 'اختار' : 'Pick')) + '</b></button>' +
      '</div>';
    h += '<div class="sbody"><button class="btn" id="clGo">' + E(ar ? 'اعرض زملاءك' : 'Find classmates') + '</button></div>';
    openSheet(h); bindSheetClose();
    var bs = $('sheet').querySelectorAll('[data-cl]');
    for (var i = 0; i < bs.length; i++) {
      bs[i].onclick = function () { classPick(this.getAttribute('data-cl')); };
    }
    var go = $('clGo');
    if (go) go.onclick = function () { classSaveThenList(); };
  });
}
function classPick(kind) {
  var ar = LANG === 'ar';
  var list = kind === 'uni' ? CLS.unis : (kind === 'fac' ? CLS.facs : ['1','2','3','4','5','6','grad']);
  var title = kind === 'uni' ? (ar ? 'الجامعة' : 'University') : (kind === 'fac' ? (ar ? 'الكلية' : 'Faculty') : (ar ? 'السنة' : 'Year'));
  var h = sheetHead(title) + '<div class="sbody"><div class="shlist">';
  for (var i = 0; i < list.length; i++) {
    var label = kind === 'year' ? clsYearLabel(list[i]) : list[i];
    h += '<button data-clp="' + E(list[i]) + '"><span>' + E(label) + '</span></button>';
  }
  h += '</div></div>';
  openSheet(h); bindSheetClose();
  var bs = $('sheet').querySelectorAll('[data-clp]');
  for (var j = 0; j < bs.length; j++) {
    bs[j].onclick = function () {
      var v = this.getAttribute('data-clp');
      if (kind === 'uni') CLS.me.uni = v;
      else if (kind === 'fac') CLS.me.fac = v;
      else CLS.me.year = v;
      classSheet();
    };
  }
}
function classSaveThenList() {
  var ar = LANG === 'ar';
  if (!CLS.me.uni || !CLS.me.fac) { toast(ar ? 'اختار الجامعة والكلية الأول' : 'Pick university and faculty first'); return; }
  api('/api/classmates', { uni: CLS.me.uni, fac: CLS.me.fac, year: CLS.me.year }).then(function (r) {
    if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
    classListSheet();
  });
}
function classListSheet() {
  var ar = LANG === 'ar';
  var h = sheetHead(ar ? 'لمة الكلية' : 'Your campus');
  h += '<div class="sbody"><p class="note">' + E(CLS.me.uni + ' — ' + CLS.me.fac) + '</p></div>';
  h += '<div class="sbody"><button class="btn ghost" id="clSame">' + E(CLS.same ? (ar ? 'وريني كل السنوات' : 'Show all years') : (ar ? 'نفس سنتي بس' : 'Same year only')) + '</button></div>';
  h += '<div class="glist" id="clList"><div class="hint">' + E(ar ? 'بنجيب زمايلك…' : 'Loading…') + '</div></div>';
  openSheet(h); bindSheetClose();
  var sm = $('clSame');
  if (sm) sm.onclick = function () { CLS.same = !CLS.same; classListSheet(); };
  api('/api/classmates' + (CLS.same ? '?same=1' : '')).then(function (r) {
    var box = $('clList'); if (!box) return;
    var list = (r.ok && r.d && r.d.list) || [];
    if (!list.length) {
      box.innerHTML = '<div class="hint">' + E(ar ? 'لا يوجد زملاء لك على لمة بعد. أرسل لهم رابط التطبيق.' : 'No classmates here yet.') + '</div>';
      return;
    }
    var hh = '';
    for (var i = 0; i < list.length; i++) {
      var x = list[i];
      hh += '<button class="gmem" data-clu="' + E(x.username) + '">' + avHTML(x.name, x.username, x.avatar_id, 'sm') +
        '<span class="gname">' + E(x.name) + '<i class="gun">@' + E(x.username) + '</i></span>' +
        (x.same ? '<span class="gtag">' + E(ar ? 'سنتك' : 'Same year') + '</span>' : (x.year ? '<span class="gtag">' + E(clsYearLabel(x.year)) + '</span>' : '')) +
        '</button>';
    }
    box.innerHTML = hh;
    var bs = box.querySelectorAll('[data-clu]');
    for (var j = 0; j < bs.length; j++) {
      bs[j].onclick = function () { var u = this.getAttribute('data-clu'); closeSheet(); setTimeout(function () { openUser(u); }, 220); };
    }
  });
}

/* ---------- settings ---------- */
var SET_PAGE = 'root';
function arStates() {
  try { var a = JSON.parse(S('ar_states') || '[]'); return Array.isArray(a) ? a.filter(function (x) { return x && String(x.text || '').trim(); }) : []; } catch (e) { return []; }
}
function arSaveStates(list, activeId, activeText) {
  var st = { ar_states: JSON.stringify(list || []), ar_active: activeId || '' };
  if (activeText && String(activeText).trim()) st.autoreply_text = String(activeText).trim().slice(0, 300);
  return api('/api/profile', { settings: st });
}
var SET_T = {
  root: ['Settings', 'الإعدادات'],
  account: ['Account', 'الحساب'],
  privacy: ['Privacy', 'الخصوصية'],
  look: ['Appearance', 'شكل التطبيق'],
  chats: ['Chats', 'المحادثات'],
  data: ['Data saver', 'توفير النت'],
  lock: ['App lock', 'قفل التطبيق'],
  close: ['Close friends', 'المقربون'],
  notif: ['Phone notifications', 'الإشعارات على الهاتف'],
  badges: ['Badges', 'الشارات'],
  reports: ['My reports', 'بلاغاتي'],
  link: ['Your link', 'رابطك الشخصي'],
  autoreply: ['Auto-reply', 'الرد التلقائي']
};
function timeOpts(cur) {
  var ar = LANG === 'ar', h = '<option value="">' + E(ar ? 'بدون تحديد' : 'Not set') + '</option>';
  var slots = [];
  for (var m = 0; m < 24 * 60; m += 30) slots.push(m);
  for (var i = 0; i < slots.length; i++) {
    var hh = Math.floor(slots[i] / 60), mm = slots[i] % 60;
    var v = (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm;
    h += '<option value="' + v + '"' + (cur === v ? ' selected' : '') + '>' + v + '</option>';
  }
  h += '<option value="23:59"' + (cur === '23:59' ? ' selected' : '') + '>23:59</option>';
  return h;
}
function setTitle(k, ar) { var x = SET_T[k] || SET_T.root; return x[ar ? 1 : 0]; }
function openSettings(page) {
  SET_PAGE = page || 'root';
  show('s-set', true);
  renderSet();
}
function setGo(k) {
  if (k === 'logout') { logout(); return; }
  if (k === 'admin') { show('s-admin', true); renderAdmin(); return; }
  if (k === 'about') { window.open('/about/', '_blank'); return; }
  if (k === 'root') { SET_PAGE = 'root'; renderSet(); return; }
  SET_PAGE = k; renderSet();
  layerPush('set', function () { SET_PAGE = 'root'; renderSet(); });
}
function setBack() {
  if (SET_PAGE === 'root') { history.back(); return; }
  SET_PAGE = 'root'; renderSet();
  layerClose('set');
}
function setRow(o) {
  var chev = o.chev === false ? '' : '<span class="setch">' + (o.tog === undefined ? '›' : '') + '</span>';
  return '<button class="setrow' + (o.danger ? ' danger' : '') + '" data-set="' + o.k + '">' +
    '<span class="setic ' + (o.tint || 'a') + '">' + o.ico + '</span>' +
    '<span class="setx"><b>' + E(o.t) + '</b>' + (o.v ? '<small>' + (String(o.v).charAt(0) === '@' ? ltr(o.v) : E(o.v)) + '</small>' : '') + '</span>' +
    (o.tog !== undefined ? '<i class="tog' + (o.tog ? ' on' : '') + '"></i>' : chev) +
    '</button>';
}
function iconName(n, ar) {
  var N = [['Default', 'الافتراضية'], ['Icon 2', 'الأيقونة الثانية'], ['Icon 3', 'الأيقونة الثالثة'], ['Icon 4', 'الأيقونة الرابعة']];
  var x = N[Number(n) || 0] || N[0];
  return x[ar ? 1 : 0];
}
function themeName(ar) {
  var M = { '': ['Teal', 'تركواز'], teal: ['Teal', 'تركواز'], violet: ['Violet', 'بنفسجي'], sunset: ['Sunset', 'برتقالي'], ocean: ['Ocean', 'أزرق'], rose: ['Rose', 'وردي'], midnight: ['Midnight', 'رمادي داكن'] };
  var x = M[typeof THEME === 'undefined' ? '' : THEME] || M[''];
  return x[ar ? 1 : 0];
}
function appBgName(ar) {
  var B = { '': ['Default', 'الافتراضية'], aurora: ['Aurora', 'الشفق'], sunset: ['Sunset', 'الغروب'], ocean: ['Ocean', 'المحيط'], forest: ['Forest', 'الغابة'], rose: ['Rose', 'وردي'], mono: ['Mono', 'رمادي'], sand: ['Sand', 'رملي'], lavender: ['Lavender', 'لافندر'], mint: ['Mint', 'نعناعي'], night: ['Night', 'ليلي'], candy: ['Candy', 'حلو'], steel: ['Steel', 'معدني'] };
  var P = { '': ['', ''], dots: [' ·', ' · نقاط'], grid: [' ·', ' · شبكة'], lines: [' ·', ' · خطوط'], waves: [' ·', ' · موج'], hearts: [' ·', ' · قلوب'], stars: [' ·', ' · نجوم'] };
  var b = B[APP_BG.bg] || B[''], q = P[APP_BG.pat] || P[''];
  if (!APP_BG.bg && !APP_BG.pat) return b[ar ? 1 : 0];
  return b[ar ? 1 : 0] + q[ar ? 1 : 0];
}
function privState() {
  return {
    presence: (ME.hide_lastseen || ME.hide_online) ? 1 : 0,
    hide_typing: ME.hide_typing ? 1 : 0,
    no_receipts: ME.no_receipts ? 1 : 0,
    hide_reads: S('hide_reads') === '1' ? 1 : 0,
    hide_story_view: S('story_hide_view') === '1' ? 1 : 0,
    hide_story_who: S('hide_story_who') === '1' ? 1 : 0
  };
}
function privCount() {
  var p = privState(), n = 0, i;
  for (i in p) if (p[i]) n++;
  return n;
}
function dmPolicyLabel() {
  var v = S('dm_policy') || 'all';
  return v === 'none' ? (LANG === 'ar' ? 'محدش' : 'Nobody') : (v === 'contacts' ? (LANG === 'ar' ? 'المحادثات التي تتحدث معها فقط' : 'People I chat with') : (LANG === 'ar' ? 'الكل' : 'Everyone'));
}
function dmSheet() {
  var ar = LANG === 'ar', cur = S('dm_policy') || 'all';
  var opts = [
    ['all', ar ? 'الكل' : 'Everyone', ar ? 'أي شخص يمكنه بدء محادثة معك' : 'Anyone can message you'],
    ['contacts', ar ? 'المحادثات التي تتحدث معها فقط' : 'People I already chat with', ar ? 'من بينك وبينهم محادثة سابقة' : 'Only people you already have a chat with'],
    ['none', ar ? 'محدش' : 'Nobody', ar ? 'لا يمكن لأحد بدء محادثة معك' : 'Nobody can message you']
  ];
  var h = sheetHead(ar ? 'مين يقدر يبعتلك خاص' : 'Who can message you') + '<div class="shlist">';
  for (var i = 0; i < opts.length; i++) {
    h += '<button data-pol="' + opts[i][0] + '"><span style="flex:1;text-align:start"><b>' + E(opts[i][1]) + '</b><br><small style="color:var(--mut)">' + E(opts[i][2]) + '</small></span>' + (cur === opts[i][0] ? '<i class="archk">✓</i>' : '') + '</button>';
  }
  h += '</div>';
  openSheet(h); bindSheetClose();
  var bs = document.querySelectorAll('#sheet [data-pol]');
  for (var j = 0; j < bs.length; j++) {
    bs[j].onclick = function () {
      var v = this.getAttribute('data-pol');
      api('/api/profile', { settings: { dm_policy: v } }).then(function (r) {
        if (!r.ok) { toast(t('common.error')); return; }
        ME.settings = r.d.settings || {};
        closeSheet();
        toast(ar ? 'تم الحفظ' : 'Saved');
        renderSet();
      });
    };
  }
}
function cardCanvas() {
  var W = 720, H = 420;
  var c = document.createElement('canvas');
  c.width = W; c.height = H;
  var x = c.getContext('2d');
  var nm = (ME && ME.name) || '';
  var un = unameDisplay((ME && ME.username) || '');
  var g = x.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, '#0d9488'); g.addColorStop(1, '#7c3aed');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.globalAlpha = 0.12; x.fillStyle = '#fff';
  x.beginPath(); x.arc(W - 60, 40, 150, 0, Math.PI * 2); x.fill();
  x.beginPath(); x.arc(50, H - 30, 110, 0, Math.PI * 2); x.fill();
  x.globalAlpha = 1;
  x.beginPath(); x.arc(W / 2, 128, 62, 0, Math.PI * 2); x.fillStyle = 'rgba(255,255,255,.24)'; x.fill();
  x.fillStyle = '#fff'; x.textAlign = 'center'; x.direction = 'rtl';
  x.font = '700 56px "Segoe UI", Tahoma, Arial, sans-serif';
  x.fillText((nm || '?').slice(0, 1), W / 2, 148);
  x.font = '700 40px "Segoe UI", Tahoma, Arial, sans-serif';
  x.fillText(nm, W / 2, 248);
  x.font = '400 24px "Segoe UI", Tahoma, Arial, sans-serif';
  x.globalAlpha = 0.9;
  x.direction = 'ltr';
  x.fillText(un, W / 2, 288);
  x.direction = 'rtl';
  x.font = '400 23px "Segoe UI", Tahoma, Arial, sans-serif';
  x.fillText(LANG === 'ar' ? 'كلمني على التطبيق' : 'Message me on the app', W / 2, 344);
  x.font = '600 20px "Segoe UI", Tahoma, Arial, sans-serif';
  x.globalAlpha = 0.75;
  x.fillText(CFG.name || '', W / 2, 390);
  return c;
}
function shareCardSheet() {
  var ar0 = LANG === 'ar';
  var nm = (ME && ME.name) || '';
  var un = unameDisplay((ME && ME.username) || '');
  var link = location.origin + '/u/' + encodeURIComponent((ME && ME.username) || '');
  var c = cardCanvas();
  var url = '';
  try { url = c.toDataURL('image/png'); } catch (e) { url = ''; }
  var h = sheetHead(ar0 ? 'بطاقة مشاركة' : 'Share card');
  h += '<div class="sbody">' +
    (url ? '<img class="scimg" id="scImg" src="' + url + '" alt="card">' : '<div class="sharecard">' + E(nm) + '</div>') +
    '<button class="btn" id="scShare">' + E(ar0 ? 'مشاركة الصورة' : 'Share image') + '</button>' +
    '<button class="btn ghost" id="scSave">' + E(ar0 ? 'حفظ الصورة' : 'Save image') + '</button>' +
    '<button class="btn ghost" id="scCopy">' + E(ar0 ? 'نسخ الرابط' : 'Copy link') + '</button>' +
    '</div>';
  openSheet(h); bindSheetClose();
  var txt = (ar0 ? 'كلمني على ' : 'Message me on ') + (CFG.name || '') + ' — ' + un;
  var toFile = function () {
    try {
      var bin = atob(url.split(',')[1]), arr = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
      return new File([arr], 'card.png', { type: 'image/png' });
    } catch (e) { return null; }
  };
  $('scShare').onclick = function () {
    var f = url ? toFile() : null;
    if (f && navigator.canShare && navigator.canShare({ files: [f] })) {
      navigator.share({ files: [f], title: nm, text: txt }).catch(function () {});
    } else if (f && navigator.share) {
      navigator.share({ files: [f], title: nm }).catch(function () { toast(link); });
    } else { toast(ar0 ? 'مشاركة الصور غير متاحة هنا — استخدم «حفظ الصورة»' : 'Image sharing not available here — use Save image'); }
  };
  $('scSave').onclick = function () {
    if (!url) { toast(ar0 ? 'لا أستطيع إنشاء الصورة' : 'Cannot make the image'); return; }
    var a2 = document.createElement('a');
    a2.href = url; a2.download = 'card-' + ((ME && ME.username) || 'me') + '.png';
    document.body.appendChild(a2); a2.click(); a2.remove();
    toast(ar0 ? 'الصورة اتحفظت' : 'Image saved');
  };
  $('scCopy').onclick = function () {
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(function () { toast(ar0 ? 'اتنسخ الرابط' : 'Link copied'); }).catch(function () { toast(link); });
    else toast(link);
  };
}
function renderSet() {
  var box = $('s-set'); if (!box || !ME) return;
  var ar = LANG === 'ar', p = ME;
  var h = '<div class="hubhdr"><button class="iconbtn" id="setBack" aria-label="back"></button>' +
    '<div class="info"><b>' + E(setTitle(SET_PAGE, ar)) + '</b></div></div>';
  h += '<div class="setbody">';

  if (SET_PAGE === 'root') {
    h += '<div class="setgroup">' +
      setRow({ k: 'account', ico: IC.user(19), tint: 'a', t: ar ? 'الحساب' : 'Account', v: p.name }) +
      setRow({ k: 'privacy', ico: IC.lock(19), tint: 'b', t: ar ? 'الخصوصية' : 'Privacy', v: privCount() ? (privCount() + ' ' + (ar ? 'مفعّلة' : 'on')) : (ar ? 'الكل ظاهر' : 'All visible') }) +
      setRow({ k: 'look', ico: IC.image(19), tint: 'c', t: ar ? 'شكل التطبيق' : 'Appearance', v: document.body.classList.contains('dark') ? (ar ? 'ليلي' : 'Dark') : (ar ? 'نهاري' : 'Light') }) +
      setRow({ k: 'chats', ico: IC.chat(19), tint: 'd', t: ar ? 'المحادثات' : 'Chats', v: '' }) +
      setRow({ k: 'lock', ico: IC.lock(19), tint: 'b', t: ar ? 'قفل التطبيق' : 'App lock', v: S('lock_on') === '1' ? (ar ? 'مفعّل' : 'On') : (ar ? 'متوقف' : 'Off') }) +
      setRow({ k: 'close', ico: IC.user(19), tint: 'c', t: ar ? 'المقربون' : 'Close friends', v: '' }) +
      setRow({ k: 'notif', ico: IC.chat(19), tint: 'a', t: ar ? 'الإشعارات على الهاتف' : 'Phone notifications', v: PUSH.on ? (ar ? 'مفعّلة' : 'On') : (ar ? 'متوقفة' : 'Off') }) +
      setRow({ k: 'data', ico: F('<path d="M12 20.4h.01M3.4 9.2a13 13 0 0 1 17.2 0M6.6 12.8a8.4 8.4 0 0 1 10.8 0M9.8 16.2a3.6 3.6 0 0 1 4.4 0"/>', 19), tint: 'a', t: ar ? 'وضع توفير النت' : 'Data saver', v: S('data_saver') === '1' ? (ar ? 'مفعّل' : 'On') : (ar ? 'متوقف' : 'Off') }) +
      '</div><div class="setgroup">' +
      setRow({ k: 'badges', ico: IC.heart(19), tint: 'e', t: ar ? 'الشارات' : 'Badges', v: '' }) +
      setRow({ k: 'reports', ico: IC.flag(19), tint: 'b', t: ar ? 'بلاغاتي' : 'My reports', v: '' }) +
      setRow({ k: 'link', ico: IC.link(19), tint: 'a', t: ar ? 'رابطك الشخصي' : 'Your link', v: unameDisplay(p.username) }) +
      setRow({ k: 'mycard', ico: IC.user(19), tint: 'c', t: ar ? 'بطاقة مشاركة' : 'Share card', v: '' }) +
      setRow({ k: 'about', ico: IC.people(19), tint: 'd', t: ar ? 'عن المطوّر' : 'About the developer', v: '' }) +
      setRow({ k: 'privacy', ico: IC.lock(19), tint: 'a', t: ar ? 'سياسة الخصوصية' : 'Privacy policy', v: '' }) +
      setRow({ k: 'terms', ico: IC.doc ? IC.doc(19) : IC.chat(19), tint: 'c', t: ar ? 'شروط الاستخدام' : 'Terms of use', v: '' }) +
      '</div>';
    if (p.is_admin) h += '<div class="setgroup">' + setRow({ k: 'admin', ico: IC.lock(19), tint: 'b', t: t('admin.open'), v: '' }) + setRow({ k: 'reports', ico: IC.lock(19), tint: 'c', t: (LANG === 'ar' ? 'البلاغات والعقوبات' : 'Reports'), v: '' }) + '</div>';
    h += '<div class="setgroup"><button class="setrow danger" data-set="logout">' +
      '<span class="setic g">' + IC.logout(19) + '</span><span class="setx"><b>' + E(t('profile.logout')) + '</b></span></button></div>';
    h += '<p class="note pad">' + E(t('auth.note')) + '</p>';
  }

  if (SET_PAGE === 'account') {
    h += '<div class="setgroup">' +
      setRow({ k: 'name', ico: IC.pencil(19), tint: 'a', t: t('profile.editName'), v: p.name }) +
      setRow({ k: 'bio', ico: IC.chat(19), tint: 'c', t: t('profile.editBio'), v: p.bio || (ar ? 'لا توجد سيرة ذاتية' : 'No bio yet') }) +
      setRow({ k: 'photo', ico: IC.image(19), tint: 'd', t: ar ? 'الصورة الشخصية' : 'Profile photo', v: p.avatar_id ? (ar ? 'مضافة' : 'Set') : (ar ? 'بدون صورة' : 'None') }) +
      '</div><div class="setgroup">' +
      setRow({ k: 'deleteacc', ico: IC.close(19), tint: 'b', t: ar ? 'حذف حسابي' : 'Delete my account', v: '', danger: true }) +
      '</div><p class="note pad">' + E(ar
        ? 'حذف الحساب نهائي: تمسح الرسائل والصور والريلز والمنشورات والاشتراكات، ولا يمكن الرجوع فيها.'
        : 'Deleting is permanent: messages, photos, reels, posts and subscriptions are removed and cannot be recovered.') + '</p>';
  }

  if (SET_PAGE === 'privacy') {
    var pvs = privState();
    h += '<div class="setgroup">' +
      privRow('presence', t('profile.presence'), t('profile.presenceSub'), pvs.presence) +
      privRow('hide_typing', t('profile.typing'), t('profile.typingSub'), pvs.hide_typing) +
      '</div><div class="setgroup">' +
      privRow('no_receipts', t('profile.receipts'), t('profile.receiptsSub'), pvs.no_receipts) +
      privRow('hide_reads', t('profile.readsIn'), t('profile.readsInSub'), pvs.hide_reads) +
      '</div><div class="setgroup">' +
      privRow('hide_story_view', t('profile.storyView'), t('profile.storyViewSub'), pvs.hide_story_view) +
      privRow('hide_story_who', t('profile.storyWho'), t('profile.storyWhoSub'), pvs.hide_story_who) +
      '</div><div class="setgroup"><button class="setrow" id="dmPolRow"><span class="setx"><b>' + E(ar ? 'مين يقدر يبعتلك خاص' : 'Who can message you') + '</b><small>' + E(dmPolicyLabel()) + '</small></span><span class="setch">›</span></button></div>' +
      '<p class="note pad">' + E(t('profile.privacyNote')) + '</p>';
  }

  if (SET_PAGE === 'look') {
    h += '<div class="setgroup">' +
      setRow({ k: 'theme', ico: F('<circle cx="12" cy="12" r="9"/>', 19), tint: 'a', t: t('profile.theme'), v: themeName(ar) }) +
      setRow({ k: 'dark', ico: document.body.classList.contains('dark') ? IC.sun(19) : IC.moon(19), tint: 'b', t: t('profile.dark'), v: document.body.classList.contains('dark') ? (ar ? 'مفعّل' : 'On') : (ar ? 'متوقف' : 'Off') }) +
      setRow({ k: 'icon', ico: F('<rect x="3" y="3" width="18" height="18" rx="5"/>', 19), tint: 'c', t: t('profile.icon'), v: iconName(p.icon, ar) }) +
      setRow({ k: 'appbg', ico: IC.image(19), tint: 'd', t: ar ? 'خلفية التطبيق والرسومات' : 'App background and graphics', v: appBgName(ar) }) +
      setRow({ k: 'fsize', ico: F('<path d="M4 19 9 5l5 14M6 14h6"/><path d="M15 19v-9m0 9h5m-5-9h5"/>', 19), tint: 'e', t: 'حجم الخط', v: fsName() }) +
      '</div><p class="note pad">' + E(t('profile.iconNote')) + '</p>';
  }

  if (SET_PAGE === 'chats') {
    h += '<div class="setgroup">' +
      setRow({ k: 'hidden', ico: IC.lock(19), tint: 'b', t: t('profile.hiddenChats'), v: '' }) +
      setRow({ k: 'starred', ico: IC.heart(19), tint: 'e', t: t('menu.starred'), v: '' }) +
      setRow({ k: 'summary', ico: IC.sparkle(19), tint: 'd', t: ar ? 'ملخص المحادثات' : 'Chat summary', v: S('sum_on') === '1' ? (ar ? 'مفعّل' : 'On') : (ar ? 'متوقف' : 'Off') }) +
      setRow({ k: 'autoreply', ico: IC.send(19), tint: 'a', t: ar ? 'الرد التلقائي' : 'Auto-reply', v: S('autoreply_on') === '1' ? (ar ? 'مفعّل' : 'On') : (ar ? 'متوقف' : 'Off') }) +
      '</div><p class="note pad">' + E(ar ? 'الرد التلقائي يرسل رسالة منك تلقائيًا لأي شخص يراسلك، ويمكنك تحديد وقت عملة.' : 'Auto-reply sends a message from you to anyone who messages you, optionally only during a time window.') + '</p>';
  }

  if (SET_PAGE === 'notif') {
    h += '<div class="setgroup">' +
      setRow({ k: 'pushon', ico: IC.chat(19), tint: 'a', t: ar ? 'إشعارات الرسائل' : 'Message notifications', v: '', tog: !!PUSH.on }) +
      '</div>';
    h += '<p class="note pad">' + E(ar
      ? 'إشعار يظهر على شاشة الهاتف عند وصول رسالة جديدة، حتى لو كان التطبيق مغلقًا. يحتاج إلى تثبيت التطبيق على الشاشة الرئيسية والسماح بالإشعارات من الهاتف.'
      : 'A notification on your phone when a new message arrives, even when the app is closed. Needs the app installed on the home screen and notifications allowed on the phone.') + '</p>';
    h += '<div class="setgroup">' +
      '<button class="setrow" data-set="pushtest"><span class="setx"><b>' + E(ar ? 'إرسال إشعار تجريبي' : 'Send a test notification') + '</b><small>' + E(ar ? 'للتأكد أن الإشعارات تعمل على هذا الهاتف' : 'To check that notifications reach this phone') + '</small></span><span class="setch">›</span></button>' +
      '</div>';
  }

  if (SET_PAGE === 'close') {
    h += '<div class="setgroup" id="cfList"><div class="setrow"><span class="setx"><b>' + E(ar ? 'جارٍ التحميل…' : 'Loading…') + '</b></span></div></div>';
    h += '<p class="note pad">' + E(ar
      ? 'المقربون هم من تختارهم أنت. القصة التي تنشرها للمقربين لا تظهر لغيرهم، ولا تُحتسب في قائمتك العامة.'
      : 'Close friends are the people you pick. A story you post to close friends is hidden from everyone else.') + '</p>';
  }

  if (SET_PAGE === 'lock') {
    var lon = S('lock_on') === '1';
    h += '<div class="setgroup">';
    h += setRow({ k: 'lkpin', ico: IC.lock(19), tint: 'a', t: ar ? (lon ? 'تغيير الرقم السري' : 'تعيين رقم سري') : (lon ? 'Change PIN' : 'Set a PIN'), v: '' });
    if (lon) {
      h += setRow({ k: 'lkfp', ico: IC.user(19), tint: 'c', t: ar ? 'الفتح بالبصمة' : 'Unlock with fingerprint', v: fpHasCred() ? (ar ? 'مفعّل' : 'On') : (ar ? 'متوقف' : 'Off') });
      h += setRow({ k: 'lkoff', ico: IC.close(19), tint: 'b', t: ar ? 'إيقاف قفل التطبيق' : 'Turn off app lock', v: '', danger: true });
    }
    h += '</div><p class="note pad">' + E(ar
      ? 'عند تشغيل القفل يطلب التطبيق الرقم السري عند فتحه، وعند العودة إليه بعد أكثر من دقيقة في الخلفية. البصمة تُستخدم إن كان الجهاز يدعمها. القفل يحمي الشاشة، وليس تشفيرًا للرسائل.'
      : 'When on, the app asks for the PIN when it opens and when you come back to it after more than a minute in the background. Fingerprint is used when the device supports it. This locks the screen; it is not message encryption.') + '</p>';
  }

  if (SET_PAGE === 'data') {
    h += '<div class="setgroup">' +
      privRow('data_saver', ar ? 'وضع توفير النت' : 'Data saver', ar ? 'يقلل ما يتم تنزيله تلقائيًا' : 'Cuts down what downloads automatically', S('data_saver') === '1') +
      '</div><p class="note pad">' + E(ar
        ? 'عند التشغيل: لا تُنزَّل صور الملفات الشخصية والأغلفة، وتظهر الحروف الأولى بدلًا منها. تبدأ فيديوهات الريلز عند الضغط فقط. يتوقف تحديث المحادثة المفتوحة كل 3 ثوانٍ ويصبح كل 12 ثانية. الصور التي ترسلها أنت تُحمَّل عند الضغط عليها.'
        : 'When on: profile photos and covers are not downloaded, initials show instead. Reels only start when tapped. The open chat refreshes every 12 seconds instead of 3. Photos you receive load when you tap them.') + '</p>';
  }

  if (SET_PAGE === 'badges') {
    h += '<div class="badges" id="profBadges"></div>';
  }

  if (SET_PAGE === 'reports') {
    h += '<div class="setgroup" id="setReports"><div class="setrow"><span class="setx"><b>' + E(ar ? 'جارٍ التحميل' : 'Loading') + '</b></span></div></div>';
  }

  if (SET_PAGE === 'summary') {
    var smOn = S('sum_on') === '1', arS = LANG === 'ar';
    h += '<div class="setgroup"><button class="setrow" data-set="sum_toggle"><span class="setx"><b>' + E(arS ? 'ملخص المحادثات' : 'Chat summary') + '</b><small>' + E(arS ? (smOn ? 'مفعّل' : 'متوقف') : (smOn ? 'On' : 'Off')) + '</small></span><i class="tog' + (smOn ? ' on' : '') + '"></i></button></div>' +
      '<p class="note pad">' + E(arS
        ? 'عند التشغيل، تقرأ الخدمة نص آخر ٦٠ رسالة في المحادثة التي تطلب ملخصها، وترسله إلى موديل ذكاء اصطناعي ليعيد خمس نقاط. لا يُقرأ أي نص ولا يُرسل شيء إذا كان الخيار متوقفًا. يمكنك إيقافه في أي وقت من هنا.'
        : 'When on, the last 60 messages of the chat you summarize are read and sent to an AI model to return five points. Nothing is read or sent while this is off. You can turn it off here anytime.') + '</p>' +
      '<p class="note pad">' + E(arS
        ? 'الملخص تلقائي وقد يخطئ، فراجع الرسائل نفسها عند الحاجة. لا يُستخدم الملخص إلا عندما تطلبه بنفسك من قائمة المحادثة.'
        : 'The summary is automatic and may be wrong. Check the messages when it matters. It is only made when you ask for it from the chat menu.') + '</p>';
  }

  if (SET_PAGE === 'autoreply') {
    var on = S('autoreply_on') === '1';
    var ar2 = LANG === 'ar';
    var sts = arStates(), actId = String(S('ar_active') || '');
    h += '<div class="setgroup"><button class="setrow" data-set="ar_toggle"><span class="setx"><b>' + E(ar2 ? 'الرد التلقائي' : 'Auto-reply') + '</b><small>' + E(ar2 ? (on ? 'يعمل الآن' : 'متوقف الآن') : (on ? 'On' : 'Off')) + '</small></span><i class="tog' + (on ? ' on' : '') + '"></i></button></div>';
    h += '<p class="note pad">' + E(ar2 ? 'الحالة المختارة هي التي تُرسل لأي شخص يراسلك. يمكنك إنشاء أكثر من حالة واختيار واحدة في أي وقت.' : 'The selected state is what gets sent to anyone who messages you. Make more than one state and pick one anytime.') + '</p>';
    h += '<div class="setgroup">';
    if (!sts.length) {
      h += '<div class="setrow"><span class="setx"><b>' + E(ar2 ? 'لا توجد حالات بعد' : 'No states yet') + '</b><small>' + E(ar2 ? 'أضف أول حالة من تحت' : 'Add your first state below') + '</small></span></div>';
    } else {
      for (var si = 0; si < sts.length; si++) {
        var s1 = sts[si], isAct = String(s1.id) === actId;
        h += '<div class="arRow"><button class="setrow" data-ar="pick" data-id="' + E(String(s1.id)) + '"><span class="setx"><b>' + E(String(s1.name || '')) + '</b><small>' + E(String(s1.text || '')) + '</small></span>' + (isAct ? '<i class="archk">✓</i>' : '') + '</button><button class="arDel" data-ar="del" data-id="' + E(String(s1.id)) + '" aria-label="' + E(ar2 ? 'حذف الحالة' : 'Delete state') + '">×</button></div>';
      }
    }
    h += '</div>';
    h += '<div class="ideacard"><label class="idealbl">' + E(ar2 ? 'اسم الحالة (اختياري)' : 'State name (optional)') + '</label>' +
      '<input class="arin" id="arName" maxlength="40" placeholder="' + E(ar2 ? 'مثال: في اجتماع' : 'Example: In a meeting') + '">' +
      '<label class="idealbl" style="margin-top:14px">' + E(ar2 ? 'نص الرد' : 'Reply text') + '</label>' +
      '<textarea id="arText" maxlength="300" placeholder="' + E(ar2 ? 'مثال: مشغول الآن، سأرد عليك في أقرب وقت.' : 'Example: Busy right now, I will reply soon.') + '"></textarea>' +
      '<button class="btn" id="arAdd">' + E(ar2 ? 'إضافة الحالة' : 'Add state') + '</button></div>';
    h += '<div class="ideacard"><label class="idealbl">' + E(ar2 ? 'وقت العمل (اختياري)' : 'Time window (optional)') + '</label>' +
      '<div class="arwin"><select id="arFrom" aria-label="' + E(ar2 ? 'من' : 'From') + '">' + timeOpts(S('autoreply_from')) + '</select><span>' + E(ar2 ? 'إلى' : 'to') + '</span><select id="arTo" aria-label="' + E(ar2 ? 'إلى' : 'To') + '">' + timeOpts(S('autoreply_to')) + '</select></div>' +
      '<button class="btn" id="arSave">' + E(ar2 ? 'حفظ وقت العمل' : 'Save time window') + '</button></div>' +
      '<p class="note pad">' + E(ar2 ? 'يُرسل الرد مرة واحدة لكل محادثة كل ست ساعات، ولا يُرسل إلى نفسك. اترك الوقت فارغًا ليعمل طوال اليوم.' : 'The reply is sent once per chat every six hours and never to yourself. Leave the times empty for all day.') + '</p>';
  }

  if (SET_PAGE === 'link') {
    h += '<div class="setgroup"><div class="setrow"><span class="setx"><b>' + ltr(location.origin + '/' + p.username) + '</b>' +
      '<small>' + E(t('profile.linkNote')) + '</small></span></div></div>' +
      '<div class="setgroup"><button class="setrow" data-set="copy"><span class="setic a">' + IC.copy(19) + '</span><span class="setx"><b>' + E(t('profile.copy')) + '</b></span></button></div>';
  }

  h += '</div>';
  box.innerHTML = h;

  var b = $('setBack'); if (b) { b.innerHTML = IC.back(22); b.onclick = setBack; }
  var rows = box.querySelectorAll('[data-set]');
  for (var i = 0; i < rows.length; i++) {
    rows[i].onclick = function () {
      var k = this.getAttribute('data-set');
      if (k === 'theme') { themePicker(); return; }
      if (k === 'dark') { setDark(!document.body.classList.contains('dark'), true); renderSet(); return; }
      if (k === 'icon') { iconSheet(); return; }
      if (k === 'appbg') { appBgSheet(); return; }
      if (k === 'fsize') { fsSheet(); return; }
      if (k === 'hidden') { HIDDEN_SHOWN = true; loadHidden(); return; }
      if (k === 'starred') { starredList(); return; }
      if (k === 'summary') { setGo('summary'); return; }
      if (k === 'reports') { modSheet(); return; }
      if (k === 'copy') { profileAction('copy'); return; }
      if (k === 'name' || k === 'bio') { profileAction(k); return; }
      if (k === 'sum_toggle') {
        var snv = S('sum_on') === '1' ? '' : '1';
        api('/api/profile', { settings: { sum_on: snv } }).then(function (r) {
          if (!r.ok) { toast(t('common.error')); return; }
          ME.settings = r.d.settings || {}; renderSet();
        });
        return;
      }
      if (k === 'ar_toggle') {
        var nv = S('autoreply_on') === '1' ? '' : '1';
        api('/api/profile', { settings: { autoreply_on: nv } }).then(function (r) {
          if (!r.ok) { toast(t('common.error')); return; }
          ME.settings = r.d.settings || {}; renderSet();
        });
        return;
      }
      if (k === 'mycard') { shareCardSheet(); return; }
      if (k === 'photo') { pickAvatar(); return; }
      if (k === 'pushon') { pushToggle(); return; }
      if (k === 'pushtest') { pushTest(); return; }
      if (k === 'deleteacc') { deleteAccountSheet(); return; }
      if (k === 'privacy') { window.open('/privacy/', '_blank'); return; }
      if (k === 'terms') { window.open('/terms/', '_blank'); return; }
      if (k === 'lkpin') { lockPinSheet(S('lock_on') === '1'); return; }
      if (k === 'lkoff') { lockClearSheet(); return; }
      if (k === 'lkfp') {
        if (!fpAvailable()) { toast(LANG === 'ar' ? 'هذا الجهاز لا يدعم البصمة' : 'This device has no fingerprint support'); return; }
        if (fpHasCred()) {
          try { localStorage.removeItem('kc_lock_cred'); } catch (e) {}
          toast(LANG === 'ar' ? 'تم إيقاف البصمة' : 'Fingerprint off');
          renderSet();
          return;
        }
        fpRegister().then(function () {
          toast(LANG === 'ar' ? 'تم تشغيل البصمة' : 'Fingerprint on');
          renderSet();
        }).catch(function () {
          toast(LANG === 'ar' ? 'تعذر تشغيل البصمة على هذا الجهاز' : 'Could not enable fingerprint here');
        });
        return;
      }
      setGo(k);
    };
  }
  var ts = box.querySelectorAll('[data-priv]');
  for (var j = 0; j < ts.length; j++) {
    ts[j].onclick = function () {
      var k = this.getAttribute('data-priv');
      if (k === 'data_saver') {
        var dv = S('data_saver') === '1' ? '' : '1';
        api('/api/profile', { settings: { data_saver: dv } }).then(function (r) {
          if (!r.ok) { toast(t('common.error')); return; }
          ME.settings = r.d.settings || {};
          applyDataSaver();
          renderSet();
          renderAll();
          toast(dv === '1' ? (LANG === 'ar' ? 'تم تشغيل توفير النت' : 'Data saver on') : (LANG === 'ar' ? 'تم إيقاف توفير النت' : 'Data saver off'));
        });
        return;
      }
      if (k === 'story_hide_view') {
        var nv = S('story_hide_view') === '1' ? '' : '1';
        api('/api/profile', { settings: { story_hide_view: nv } }).then(function (r) {
          if (!r.ok) { toast(t('common.error')); return; }
          ME.settings = r.d.settings || {};
          renderSet();
        });
        return;
      }
      var pv = privState();
      pv[k] = pv[k] ? 0 : 1;
      api('/api/profile', { privacy: pv }).then(function (r) {
        if (!r.ok) { toast(t('common.error')); return; }
        var q = r.d.privacy || {};
        ME.hide_lastseen = q.hide_lastseen; ME.hide_online = q.hide_online;
        ME.hide_typing = q.hide_typing; ME.no_receipts = q.no_receipts;
        if (r.d.settings) ME.settings = r.d.settings;
        renderSet();
        toast(pv[k] ? (LANG === 'ar' ? 'تم الإخفاء' : 'Hidden') : (LANG === 'ar' ? 'ظاهر تاني' : 'Visible again'));
      });
    };
  }
  if (SET_PAGE === 'privacy') {
    var dpr = $('dmPolRow'); if (dpr) dpr.onclick = dmSheet;
  }
  if (SET_PAGE === 'autoreply') {
    var arPick = document.querySelectorAll('[data-ar="pick"]');
    for (var api2 = 0; api2 < arPick.length; api2++) {
      arPick[api2].onclick = function () {
        var pid = this.getAttribute('data-id');
        var plist = arStates();
        var phit = plist.filter(function (x) { return String(x.id) === String(pid); })[0];
        arSaveStates(plist, pid, phit ? phit.text : '').then(function (r) {
          if (!r.ok) { toast(t('common.error')); return; }
          ME.settings = r.d.settings || {};
          toast(LANG === 'ar' ? 'الحالة الحالية اتغيرت' : 'Current state changed');
          renderSet();
        });
      };
    }
    var arDelBtns = document.querySelectorAll('[data-ar="del"]');
    for (var apd = 0; apd < arDelBtns.length; apd++) {
      arDelBtns[apd].onclick = function () {
        var did = this.getAttribute('data-id');
        var dlist = arStates().filter(function (x) { return String(x.id) !== String(did); });
        var wasAct = String(S('ar_active') || '') === String(did);
        var newAct = wasAct ? (dlist[0] ? String(dlist[0].id) : '') : String(S('ar_active') || '');
        var newTxt = '';
        for (var di = 0; di < dlist.length; di++) { if (String(dlist[di].id) === newAct) newTxt = dlist[di].text; }
        arSaveStates(dlist, newAct, newTxt).then(function (r) {
          if (!r.ok) { toast(t('common.error')); return; }
          ME.settings = r.d.settings || {};
          renderSet();
        });
      };
    }
    var arAddBtn = $('arAdd');
    if (arAddBtn) arAddBtn.onclick = function () {
      var nm = ($('arName') && $('arName').value || '').trim();
      var tx = ($('arText') && $('arText').value || '').trim();
      if (tx.length < 2) { toast(LANG === 'ar' ? 'اكتب نص الرد الأول' : 'Write the reply text first'); return; }
      var alist = arStates();
      var nid = Date.now().toString(36) + Math.floor(Math.random() * 1000).toString(36);
      alist.push({ id: nid, name: nm || (LANG === 'ar' ? 'حالة' : 'State'), text: tx.slice(0, 300) });
      arSaveStates(alist, nid, tx).then(function (r) {
        if (!r.ok) { toast(t('common.error')); return; }
        ME.settings = r.d.settings || {};
        toast(LANG === 'ar' ? 'تمت إضافة الحالة واختيارها' : 'State added and selected');
        renderSet();
      });
    };
    var sv = $('arSave');
    if (sv) sv.onclick = function () {
      var fv = ($('arFrom') && $('arFrom').value || '');
      var tv = ($('arTo') && $('arTo').value || '');
      api('/api/profile', { settings: { autoreply_from: fv, autoreply_to: tv } }).then(function (r) {
        if (!r.ok) { toast(t('common.error')); return; }
        ME.settings = r.d.settings || {};
        toast(LANG === 'ar' ? 'تم الحفظ' : 'Saved');
        renderSet();
      });
    };
  }
  if (SET_PAGE === 'close') loadClose();
  if (SET_PAGE === 'notif' && !PUSH.ready) pushLoad();
  if (SET_PAGE === 'badges') paintBadges($('profBadges'));
  if (SET_PAGE === 'reports') {
    api('/api/report').then(function (r) {
      var el = $('setReports'); if (!el) return;
      var list = (r.ok && r.d && (r.d.reports || r.d.list)) || [];
      var ar2 = LANG === 'ar';
      if (!list.length) { el.innerHTML = '<div class="setrow"><span class="setx"><b>' + E(ar2 ? 'لا توجد بلاغات' : 'No reports') + '</b></span></div>'; return; }
      var hh = '';
      for (var q = 0; q < list.length; q++) {
        var it = list[q];
        hh += '<div class="setrow"><span class="setx"><b>' + E(it.reason || it.body || '-') + '</b><small>' + E(ago(it.created_at || 0)) + '</small></span></div>';
      }
      el.innerHTML = hh;
    });
  }
}

function privRow(k, title, sub, on) {
  return '<button class="setrow" data-priv="' + k + '"><span class="setx"><b>' + E(title) + '</b><small>' + E(sub) + '</small></span><i class="tog' + (on ? ' on' : '') + '"></i></button>';
}
function V(u) {
  if (!u || !u.verified) return '';
  return '<svg class="vbadge" viewBox="0 0 24 24" width="15" height="15" aria-label="verified"><circle cx="12" cy="12" r="11" fill="#1d9bf0"/><path d="M6.9 12.4l3.3 3.3 7-7" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
}
function founderTag(u) {
  return (u && u.founder) ? '<i class="founder">' + (LANG === 'ar' ? 'مؤسس' : 'Founder') + '</i>' : '';
}
function coverHTML(u, editable) {
  var c = (u && u.cover_id && !DATA_SAVER) ? '<img class="pcimg" src="/api/photo?id=' + u.cover_id + '" alt="">' : '';
  var btns = editable ? '<div class="pcbtns"><button id="pcPick">' + E(LANG === 'ar' ? (c ? 'تغيير الغلاف' : 'إضافة غلاف') : (c ? 'Change cover' : 'Add cover')) + '</button>' +
    (c ? '<button id="pcDel">' + E(LANG === 'ar' ? 'إزالة' : 'Remove') + '</button>' : '') + '</div>' : '';
  return '<div class="pcover' + (c ? ' has' : '') + '">' + c + btns + '</div>';
}
function unameDisplay(un) {
  var u = String(un || '');
  if (u === 'karim_emad_el_din') return 'Karim_Emad_El_Din';
  return '@' + u;
}
function unameHTML(un) { return ltr(unameDisplay(un)); }
function ltr(txt) { return '<span dir="ltr" style="unicode-bidi:isolate">' + E(String(txt == null ? '' : txt)) + '</span>'; }
function qrSheet() {
  var ar = LANG === 'ar';
  var url = location.origin + '/?u=' + encodeURIComponent(ME.username);
  var h = sheetHead(ar ? 'رمز QR' : 'QR code');
  h += '<div class="sbody qrbox"><div class="qrimg" id="qrImg"></div>' +
    '<div class="qrusr">' + unameHTML(ME.username) + '</div>' +
    '<p class="note">' + E(ar ? 'اطلب من أحد تصوير هذا الكود بكاميرا الهاتف للوصول إلى حسابك.' : 'Let someone scan this with their camera to reach your account.') + '</p>' +
    '<button class="btn" id="qrCopy">' + E(ar ? 'نسخ الرابط' : 'Copy link') + '</button></div>';
  openSheet(h); bindSheetClose();
  var img = $('qrImg');
  function draw(tn, cell) { var q = qrcode(tn, 'M'); q.addData(url); q.make(); img.innerHTML = q.createSvgTag({ cellSize: cell, margin: 2 }); }
  try { draw(0, 6); } catch (e) { try { draw(6, 5); } catch (e2) { img.innerHTML = '<p class="note">' + E(ar ? 'لا أستطيع إنشاء الكود الآن.' : 'Could not build the code now.') + '</p>'; } }
  var cp = $('qrCopy');
  if (cp) cp.onclick = function () { try { navigator.clipboard.writeText(url); toast(t('profile.copied')); } catch (e) { toast(t('common.error')); } };
}
function inviteLink(code) { return location.origin + '/?invite=' + encodeURIComponent(code); }
function inviteAccept(code) {
  if (!code) return;
  var ar = LANG === 'ar';
  api('/api/invite', { action: 'accept', code: code }).then(function (r) {
    if (!r.ok) { toast((r.d && r.d.message) || (ar ? 'الرابط غير صالح أو انتهى' : 'This link is not valid')); return; }
    var g = (r.d && r.d.group) || {};
    toast(r.d.already ? (ar ? 'أنت عضو في «' + (g.name || '') + '» بالفعل' : 'You are already in this group')
                     : (ar ? 'انضممت إلى «' + (g.name || '') + '»' : 'You joined the group'));
    loadGroups();
    if (r.d.id) setTimeout(function () { openGroup(r.d.id); }, 800);
  });
}
/* «لمة العيلة»: جروب مقفول بكود — الكود عند صاحب الجروب، ومحدش يدخل من غيره */
function familySheet() {
  var ar = LANG === 'ar';
  var g = (CUR && CUR.data && CUR.data.group) || {};
  if (!ME || g.owner_id !== ME.id) { toast(ar ? 'لمة العيلة لصاحب اللمة بس' : 'Owner only'); return; }
  var closed = !!g.closed;
  var h = sheetHead(ar ? 'لمة العيلة' : 'Family circle');
  h += '<div class="sbody"><p class="note">' + E(ar ? 'مجموعة مقفولة بكود. لا تظهر في البحث، ولا يدخلها أحد دون الكود. الكود الذي ترسله لأهل بيتك هو المفتاح.' : 'A closed group with a code. It does not show in search and nobody joins without the code.') + '</p></div>';
  h += '<div class="sbody"><button class="btn' + (closed ? ' ghost' : '') + '" id="famToggle">' + E(closed ? (ar ? 'اللمة مقفولة — افتحها' : 'Closed — open it') : (ar ? 'اقفل اللمة بكود' : 'Close with a code')) + '</button></div>';
  h += '<div id="famBox"></div>';
  openSheet(h); bindSheetClose();
  function paintBox() {
    var box = $('famBox'); if (!box) return;
    if (!closed) { box.innerHTML = ''; return; }
    box.innerHTML = '<div class="sect">' + E(ar ? 'كود الدخول' : 'Join code') + '</div><div class="sbody"><div class="famCode" id="famCode">…</div><div class="famBtns"><button class="btn" id="famCopy">' + E(ar ? 'نسخ الكود' : 'Copy code') + '</button><button class="btn ghost" id="famNew">' + E(ar ? 'كود جديد' : 'New code') + '</button></div></div>';
    api('/api/invite', { action: 'create', id: CUR.id }).then(function (r) {
      var el = $('famCode'); if (!el) return;
      if (!r.ok) { el.textContent = (r.d && r.d.message) || t('common.error'); return; }
      el.textContent = r.d.pretty || r.d.code || '';
      el.setAttribute('data-code', r.d.code || '');
    });
    var cp = $('famCopy');
    if (cp) cp.onclick = function () {
      var el = $('famCode'); var code = el ? (el.getAttribute('data-code') || el.textContent) : '';
      if (!code) return;
      try { navigator.clipboard.writeText(code); toast(ar ? 'اتنسخ' : 'Copied'); } catch (e) { toast(code); }
    };
    var nw = $('famNew');
    if (nw) nw.onclick = function () {
      api('/api/invite', { action: 'newcode', id: CUR.id }).then(function (r2) {
        if (!r2.ok) { toast((r2.d && r2.d.message) || t('common.error')); return; }
        var el2 = $('famCode');
        if (el2) { el2.textContent = r2.d.pretty || r2.d.code; el2.setAttribute('data-code', r2.d.code || ''); }
        toast(ar ? 'كود جديد جاهز — القديم وقف' : 'New code ready — the old one stopped');
      });
    };
  }
  var tg = $('famToggle');
  if (tg) tg.onclick = function () {
    api('/api/groups', { action: 'closed', id: CUR.id, closed: closed ? 0 : 1 }).then(function (r) {
      if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
      if (CUR && CUR.data && CUR.data.group) CUR.data.group.closed = r.d.closed;
      closed = !!r.d.closed;
      tg.textContent = closed ? (ar ? 'اللمة مقفولة — افتحها' : 'Closed — open it') : (ar ? 'اقفل اللمة بكود' : 'Close with a code');
      tg.className = 'btn' + (closed ? ' ghost' : '');
      paintBox();
    });
  };
  paintBox();
}
function joinByCodeSheet() {
  var ar = LANG === 'ar';
  var h = sheetHead(ar ? 'الانضمام بكود' : 'Join with a code');
  h += '<div class="sbody"><p class="note">' + E(ar ? 'اكتب الكود الذي وصلك، مثل K7M4-RT2Q.' : 'Type the code you got, like K7M4-RT2Q.') + '</p><input id="jbcIn" dir="ltr" maxlength="20" placeholder="XXXX-XXXX" style="text-align:center;letter-spacing:2px;font-weight:800"></div>';
  h += '<div class="sbody"><button class="btn" id="jbcGo">' + E(ar ? 'انضم' : 'Join') + '</button></div>';
  openSheet(h); bindSheetClose();
  $('jbcGo').onclick = function () {
    var code = ($('jbcIn').value || '').trim();
    if (!code) return;
    api('/api/invite', { action: 'accept', code: code }).then(function (r) {
      if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
      closeSheet(); loadGroups();
      setTimeout(function () { openGroup(r.d.id); }, 400);
    });
  };
}

function inviteSheet() {
  if (!CUR || CUR.type !== 'group') return;
  var ar = LANG === 'ar';
  var h = sheetHead(ar ? 'دعوة برابط' : 'Invite link');
  h += '<div class="sbody qrbox"><div class="qrimg" id="ivQr"></div>' +
    '<div class="ivlink" id="ivLink">' + E(ar ? 'جارٍ التحضير…' : 'Preparing…') + '</div>' +
    '<p class="note">' + E(ar ? 'أي شخص يفتح هذا الرابط وينضم يصبح عضوًا في المجموعة ويرى الرسائل الجديدة.' : 'Anyone who opens this link joins the group.') + '</p>' +
    '<button class="btn" id="ivCopy">' + E(ar ? 'نسخ الرابط' : 'Copy link') + '</button>' +
    '<button class="btn ghost" id="ivShare">' + E(ar ? 'مشاركة' : 'Share') + '</button>' +
    '<button class="btn ghost" id="ivRevoke">' + E(ar ? 'إلغاء الرابط' : 'Turn link off') + '</button></div>';
  openSheet(h); bindSheetClose();
  var url = '';
  api('/api/invite', { action: 'create', id: CUR.id }).then(function (r) {
    var lk = $('ivLink');
    if (!r.ok) { if (lk) lk.textContent = (r.d && r.d.message) || (ar ? 'تعذّر إنشاء الرابط' : 'Could not create the link'); return; }
    url = inviteLink(r.d.code);
    if (lk) lk.textContent = url;
    var img = $('ivQr');
    if (img) {
      function draw(tn, cell) { var q = qrcode(tn, 'M'); q.addData(url); q.make(); img.innerHTML = q.createSvgTag({ cellSize: cell, margin: 2 }); }
      try { draw(0, 6); } catch (e) { try { draw(6, 5); } catch (e2) { img.innerHTML = ''; } }
    }
    var cp = $('ivCopy');
    if (cp) cp.onclick = function () { try { navigator.clipboard.writeText(url); toast(t('profile.copied')); } catch (e) { toast(t('common.error')); } };
    var sh = $('ivShare');
    if (sh) sh.onclick = function () {
      if (navigator.share) { navigator.share({ title: ar ? 'دعوة للمجموعة' : 'Group invite', url: url }).catch(function () {}); }
      else { try { navigator.clipboard.writeText(url); toast(t('profile.copied')); } catch (e) {} }
    };
    var rv = $('ivRevoke');
    if (rv) rv.onclick = function () {
      api('/api/invite', { action: 'revoke', id: CUR.id }).then(function (rr) {
        if (!rr.ok) { toast((rr.d && rr.d.message) || t('common.error')); return; }
        closeSheet(); toast(ar ? 'تم إلغاء الرابط' : 'Link turned off');
      });
    };
  });
}
function profileAction(a) {
  if (a === 'settings') { openSettings('root'); return; }
  if (a === 'share') { openSettings('link'); return; }
  if (a === 'qr') { qrSheet(); return; }
  if (a === 'class') { classSheet(); return; }
  if (a === 'copy') {
    try { navigator.clipboard.writeText(location.origin + '/' + ME.username); toast(t('profile.copied')); } catch (e) { toast(t('common.error')); }
    return;
  }
  if (a === 'logout') { logout(); return; }
  if (a === 'theme') { themePicker(); return; }
  if (a === 'starred') { starredList(); return; }
  if (a === 'myrep') { myReports(); return; }
  if (a === 'admin') { show('s-admin', true); renderAdmin(); return; }
  if (a === 'dark') { setDark(!document.body.classList.contains('dark'), true); return; }
  if (a === 'hidden') { HIDDEN_SHOWN = true; loadHidden(); return; }
  if (a === 'photo') { pickAvatar(); return; }
  if (a === 'icon') { iconSheet(); return; }
  if (a === 'name' || a === 'bio') {
    var h = sheetHead(a === 'name' ? t('profile.editName') : t('profile.editBio'));
    h += '<div class="sbody"><input id="edV" maxlength="' + (a === 'name' ? 40 : 160) + '" value="' + E(a === 'name' ? ME.name : (ME.bio || '')) + '"><button class="btn" id="edGo">' + E(t('pin.save')) + '</button></div>';
    openSheet(h); bindSheetClose();
    $('edGo').onclick = function () {
      var v = ($('edV').value || '').trim();
      var payload = {}; payload[a] = v;
      api('/api/profile', payload).then(function (r) {
        if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
        if (a === 'name') ME.name = r.d.name; else ME.bio = r.d.bio || '';
        closeSheet(); renderProfile(); toast(t('profile.saved'));
      });
    };
  }
}
function pickCover() {
  var f = $('fileInput'); f.value = '';
  f.onchange = function () {
    var file = f.files && f.files[0]; if (!file) return;
    toast(LANG === 'ar' ? 'جارٍ رفع الغلاف' : 'Uploading cover');
    compressImage(file, 1024, 0.8, 220 * 1024).then(function (url) {
      api('/api/profile', { cover: url }).then(function (r) {
        if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
        ME.cover_id = r.d.cover_id; renderProfile(); toast(t('profile.saved'));
      });
    });
  };
  f.click();
}
function removeCover() {
  api('/api/profile', { cover: 0 }).then(function (r) {
    if (!r.ok) { toast(t('common.error')); return; }
    ME.cover_id = 0; renderProfile(); toast(LANG === 'ar' ? 'تم حذف الغلاف' : 'Cover removed');
  });
}
function pickAvatar() {
  var f = $('fileInput'); f.value = '';
  f.onchange = function () {
    var file = f.files && f.files[0]; if (!file) return;
    compressImage(file, 256, 0.82, 90 * 1024).then(function (url) {
      api('/api/profile', { avatar: url }).then(function (r) {
        if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
        ME.avatar_id = r.d.avatar_id; renderProfile(); toast(t('profile.saved'));
      });
    });
  };
  f.click();
}
function iconSheet() {
  var cur = Number(ME.icon || 0);
  var h = sheetHead(t('profile.icon'));
  h += '<div class="icons">';
  for (var i = 0; i < 4; i++) {
    h += '<button data-ic="' + i + '" class="' + (cur === i ? 'on' : '') + '"><img src="/icon-' + i + '-192.png" alt="' + i + '"></button>';
  }
  h += '</div><p class="note pad">' + E(t('profile.iconNote')) + '</p>';
  openSheet(h); bindSheetClose();
  var bs = $('sheet').querySelectorAll('[data-ic]');
  for (var j = 0; j < bs.length; j++) {
    bs[j].onclick = function () {
      var n = this.getAttribute('data-ic');
      api('/api/profile', { icon: n }).then(function (r) {
        if (!r.ok) { toast(t('common.error')); return; }
        ME.icon = r.d.icon;
        var mf = $('mf'); if (mf) mf.href = '/api/manifest?i=' + (n || 0);
        closeSheet(); renderProfile(); toast(t('profile.saved'));
      });
    };
  }
}
function loadHidden() {
  api('/api/chats?hidden=1').then(function (r) {
    var cs = (r.d && r.d.chats) || [];
    var h = sheetHead(t('profile.hiddenChats'));
    if (!cs.length) h += '<div class="sbody"><p class="note">' + E(t('chats.emptyTitle')) + '</p></div>';
    else {
      h += '<div class="shlist">';
      for (var i = 0; i < cs.length; i++) {
        h += '<button data-hc="' + cs[i].id + '">' + IC.chat(20) + '<span>' + E(cs[i].name) + '</span></button>';
      }
      h += '</div>';
    }
    openSheet(h); bindSheetClose();
    var bs = $('sheet').querySelectorAll('[data-hc]');
    for (var j = 0; j < bs.length; j++) {
      bs[j].onclick = function () { closeSheet(); openChat(Number(this.getAttribute('data-hc'))); };
    }
  });
}

/* ---------- other user page ---------- */
function openFollowList(kind, uname) {
  var ar = LANG === 'ar';
  var title = kind === 'followers' ? (ar ? 'المتابعون' : 'Followers') : (ar ? 'أتابع' : 'Following');
  var h = sheetHead(title) + '<div class="sbody" id="flBody"><div class="hint">' + E(ar ? 'بتحميل…' : 'Loading…') + '</div></div>';
  openSheet(h); bindSheetClose();
  var paint = function (d) {
    var box = $('flBody'); if (!box) return;
    var list = d.users || [];
    if (!list.length) {
      box.innerHTML = '<div class="empty"><b>' + E(kind === 'followers' ? (ar ? 'لا يوجد متابعون بعد' : 'No followers yet') : (ar ? 'لا يتابع أحدًا بعد' : 'Not following anyone yet')) + '</b></div>';
      return;
    }
    var total = kind === 'followers' ? d.followers : d.following;
    var out = '<div class="fcount">' + fmtN(total) + ' ' + E(kind === 'followers' ? (ar ? 'متابع' : 'followers') : (ar ? 'أتابع' : 'following')) + '</div>';
    out += '<div class="flist">';
    for (var i = 0; i < list.length; i++) {
      var u = list[i];
      out += '<div class="frow" data-fu="' + E(u.username) + '">' + avHTML(u.name, u.username, u.avatar_id) +
        '<div class="fmid"><b>' + E(u.name) + '</b><span>' + unameHTML(u.username) + '</span></div>' +
        (kind === 'following' ? '<button class="mini ghost" data-unfol="' + u.id + '">' + E(ar ? 'إلغاء' : 'Unfollow') + '</button>' : '') +
        '</div>';
    }
    out += '</div>';
    box.innerHTML = out;
    var rows = box.querySelectorAll('[data-fu]');
    for (var r = 0; r < rows.length; r++) {
      rows[r].onclick = function (e) {
        if (e && e.target && e.target.getAttribute && e.target.getAttribute('data-unfol')) return;
        var un = this.getAttribute('data-fu');
        closeSheet();
        setTimeout(function () { openUser(un); }, 200);
      };
    }
    var ubs = box.querySelectorAll('[data-unfol]');
    for (var k = 0; k < ubs.length; k++) {
      ubs[k].onclick = function (e) {
        if (e && e.stopPropagation) e.stopPropagation();
        var btn = this, uid = Number(btn.getAttribute('data-unfol'));
        btn.disabled = true;
        api('/api/follow', { action: 'unfollow', user_id: uid }).then(function (r) {
          if (!r.ok) { btn.disabled = false; toast((r.d && r.d.message) || t('common.error')); return; }
          var row = btn.parentNode; if (row && row.parentNode) row.parentNode.removeChild(row);
          toast(ar ? 'اتلغت المتابعة' : 'Unfollowed');
          refreshMyStats();
        });
      };
    }
  };
  api('/api/follow?what=' + kind + (uname ? '&u=' + encodeURIComponent(uname) : '')).then(function (r) {
    if (!r.ok) { var b0 = $('flBody'); if (b0) b0.innerHTML = '<div class="empty"><b>' + E(ar ? 'تعذّر التحميل' : 'Could not load') + '</b></div>'; return; }
    paint(r.d);
  });
}
function wireStats(el, uname) {
  if (!el) return;
  var sp = el.querySelectorAll('span');
  if (sp[0]) { sp[0].classList.add('stap'); sp[0].onclick = function () { openFollowList('followers', uname); }; }
  if (sp[1]) { sp[1].classList.add('stap'); sp[1].onclick = function () { openFollowList('following', uname); }; }
}
function refreshMyStats() {
  api('/api/follow').then(function (r) {
    if (!r.ok) return;
    var el = $('pStats') || $('uStats');
    if (!el) return;
    el.innerHTML = '<span><b>' + fmtN(r.d.followers) + '</b> ' + E(LANG === 'ar' ? 'متابع' : 'followers') + '</span><span><b>' + fmtN(r.d.following) + '</b> ' + E(LANG === 'ar' ? 'أتابع' : 'following') + '</span>';
    wireStats(el, null);
  });
}
function openUser(username) {
  if (!username) return;
  api('/api/profile?u=' + encodeURIComponent(username)).then(function (r) {
    if (!r.ok) { toast(t('common.error')); return; }
    var u = r.d.user, ar0 = LANG === 'ar';
    var h = '<div class="pcard cover">' + coverHTML(u, false) + '<button class="iconbtn uback" id="uBack" aria-label="' + E(ar0 ? 'رجوع' : 'Back') + '">' + IC.back(22) + '</button><div class="pcbody">' + avHTML(u.name, u.username, u.avatar_id) + '<b>' + E(u.name) + V(u) + '</b><small>' + unameHTML(u.username) + '</small>' +
      '<div class="pstats inline" id="uStats"></div>' + founderTag(u) +
      (u.bio ? '<p>' + E(u.bio) + '</p>' : '') + '</div></div>';
    h += '<div class="hlblock" id="uHL"></div>';
    if (!r.d.is_me) h += '<div class="followwrap"><button class="btn" id="uFollow">' + E(ar0 ? 'متابعة' : 'Follow') + '</button></div>';
    if (r.d.is_me) h += '<div class="pbox"><p class="note">' + E(t('profile.myProfile')) + '</p></div>';
    else h += '<div class="plist"><button id="uMsg">' + IC.chat(20) + '<span>' + E(t('contacts.message')) + '</span></button>' +
      '<button id="uRep" class="reprow">' + IC.flag(20) + '<span>' + E(t('profile.report')) + '</span></button></div>';
    $('s-user').innerHTML = h;
    show('s-user', true);
    $('uBack').onclick = function () { if (CUR) show('s-thread', true); else show('s-chats'); };
    var mb = $('uMsg'); if (mb) mb.onclick = function () { openChat(null, u.username); };
    var rb = $('uRep'); if (rb) rb.onclick = function () { reportSheet('user', u.id, (LANG === 'ar' ? 'حساب @' : 'Profile @') + u.username); };
    fillHighlights('uHL', u.username);
    api('/api/follow?u=' + encodeURIComponent(u.username)).then(function (fr) {
      var el = $('uStats');
      if (el && fr.ok) el.innerHTML = '<span><b>' + fmtN(fr.d.followers) + '</b> ' + E(ar0 ? 'متابع' : 'followers') + '</span><span><b>' + fmtN(fr.d.following) + '</b> ' + E(ar0 ? 'أتابع' : 'following') + '</span>';
      if (el && fr.ok) wireStats(el, u.username);
      var fb = $('uFollow');
      if (!fb || !fr.ok) return;
      fb.textContent = fr.d.is_following ? (ar0 ? 'إلغاء المتابعة' : 'Unfollow') : (ar0 ? 'متابعة' : 'Follow');
      fb.className = 'btn' + (fr.d.is_following ? ' ghost' : '');
      fb.onclick = function () {
        api('/api/follow', { action: fr.d.is_following ? 'unfollow' : 'follow', user_id: u.id }).then(function (rr) {
          if (!rr.ok) { toast((rr.d && rr.d.message) || t('common.error')); return; }
          fr.d.is_following = rr.d.following;
          fb.textContent = rr.d.following ? (ar0 ? 'إلغاء المتابعة' : 'Unfollow') : (ar0 ? 'متابعة' : 'Follow');
          fb.className = 'btn' + (rr.d.following ? ' ghost' : '');
          var el2 = $('uStats');
          if (el2) el2.innerHTML = '<span><b>' + fmtN(rr.d.followers) + '</b> ' + E(ar0 ? 'متابع' : 'followers') + '</span><span><b>' + fmtN(rr.d.following != null ? rr.d.following : rr.d.following_count) + '</b> ' + E(ar0 ? 'أتابع' : 'following') + '</span>';
        });
      };
    });
  });
}

/* ---------- owner panel ---------- */
function renderAdmin() {
  var box = $('s-admin'); if (!box) return;
  box.innerHTML = '<div class="thdr"><button class="iconbtn" id="adBack">' + IC.back(22) + '</button><div class="info"><b>' + E(t('admin.title')) + '</b><small>' + E(t('admin.title')) + '</small></div></div><div class="hint">' + E(t('common.now')) + '</div>';
  api('/api/admin').then(function (r) {
    if (!r.ok) { box.innerHTML = '<div class="hint">' + E((r.d && r.d.message) || t('common.error')) + '</div>'; return; }
    var d = r.d, h = '';
    h += '<div class="thdr"><button class="iconbtn" id="adBack">' + IC.back(22) + '</button><div class="info"><b>' + E(t('admin.title')) + '</b><small>' + (d.totals.users || 0) + ' ' + E(t('admin.users')) + ' · ' + (d.totals.messages || 0) + ' ' + E(t('admin.messages')) + ' · ' + (d.totals.open_reports || 0) + ' ' + E(t('admin.openReports')) + '</small></div></div>';
    h += '<div class="sect">' + E(t('admin.reports')) + '</div>';
    var rs = d.reports || [];
    if (!rs.length) h += '<div class="hint">' + E(t('admin.noReports')) + '</div>';
    for (var i = 0; i < rs.length; i++) {
      var x = rs[i];
      var body = x.msg_body || x.post_body || '';
      var why = x.reason ? '<div class="cmeta" style="margin-top:6px"><span class="tm" style="background:#fef3c7;color:#92400e">' + E(x.reason) + '</span></div>' : '';
      h += '<div class="cpost"><p>' + (body ? E(body.slice(0, 240)) : '<i style="opacity:.6">' + E(t('admin.noContent')) + '</i>') + '</p>' + why + '<div class="cmeta"><span>' + E(x.type) + '</span><span>·</span><span>@' + E(x.reporter || '?') + ' → @' + E(x.reported || '?') + '</span><span>·</span><span>' + E(ago(x.created_at)) + '</span></div>' +
        '<div class="cmeta" style="margin-top:8px">' +
        (x.handled ? '<span>' + E(LANG === 'ar' ? 'تمت المعالجة' : 'Handled') + '</span>' : '<button class="mini" data-adm="resolve" data-id="' + x.id + '">' + E(LANG === 'ar' ? 'تجاهل' : 'Dismiss') + '</button>' +
          '<button class="mini" data-adm="warn" data-id="' + x.id + '">' + E(LANG === 'ar' ? 'تحذير' : 'Warn') + '</button>' +
          '<button class="mini" data-adm="del-content" data-id="' + x.id + '">' + E(LANG === 'ar' ? 'حذف المحتوى' : 'Delete content') + '</button>' +
          '<button class="mini" data-adm="block-user" data-id="' + x.id + '">' + E(LANG === 'ar' ? 'حظر' : 'Block') + '</button>' +
          '<button class="mini" style="background:#e11d48" data-adm="suspend" data-id="' + x.id + '">' + E(LANG === 'ar' ? 'إيقاف' : 'Suspend') + '</button>') +
        '</div></div>';
    }
    h += '<div class="sect">' + E(LANG === 'ar' ? 'القنوات' : 'Channels') + '</div>';
    var chs = d.channels || [];
    if (!chs.length) h += '<div class="hint">' + E(LANG === 'ar' ? 'لا توجد قنوات' : 'No channels') + '</div>';
    for (var ci = 0; ci < chs.length; ci++) {
      var cc = chs[ci];
      h += '<div class="cpost"><p><b>' + E(cc.name) + '</b> <span class="tm">@' + E(cc.owner || '?') + '</span></p>' +
        '<div class="cmeta"><span>' + (cc.followers || 0) + ' ' + E(LANG === 'ar' ? 'متابع' : 'followers') + '</span><span>·</span><span>' + (cc.posts || 0) + ' ' + E(LANG === 'ar' ? 'منشور' : 'posts') + '</span></div>' +
        '<div class="cmeta" style="margin-top:8px"><button class="mini" style="background:#e11d48" data-adm="del-channel" data-id="' + cc.id + '">' + E(LANG === 'ar' ? 'حذف القناة' : 'Delete channel') + '</button></div></div>';
    }
    h += '<div class="sect">' + E(t('admin.users')) + '</div><div class="rows">';
    var us = d.users || [];
    for (var j = 0; j < us.length; j++) {
      var u = us[j];
      h += '<div class="row"><div class="mid"><div class="top"><b>' + E(u.name) + '</b>' + (u.is_admin ? '<span class="tm">owner</span>' : '') + (u.banned ? '<span class="tm" style="color:#e11d48">' + E(t('admin.banned')) + '</span>' : '') + '</div>' +
        '<div class="bot"><span class="prev">@' + E(u.username) + ' · ' + E(t('admin.phone')) + ': ' + ltr(u.phone || '—') + ' · ' + (u.msgs || 0) + ' ' + E(t('admin.messages')) + '</span></div>' +
        '<div class="cmeta" style="margin-top:6px">' +
        (u.is_admin ? '' : '<button class="mini" data-adm="' + (u.banned ? 'unban' : 'ban') + '" data-id="' + u.id + '">' + E(u.banned ? t('admin.unban') : t('admin.ban')) + '</button>') +
        (u.is_admin ? '' : '<button class="mini" style="background:#e11d48" data-adm="delete" data-id="' + u.id + '">' + E(t('admin.delete')) + '</button>') +
        '</div></div></div>';
    }
    h += '</div>';
    box.innerHTML = h;
    var b = $('adBack'); if (b) b.onclick = function () { show('s-profile'); renderProfile(); };
    var bs = box.querySelectorAll('[data-adm]');
    for (var k = 0; k < bs.length; k++) {
      bs[k].onclick = function () {
        var act = this.getAttribute('data-adm'), id = Number(this.getAttribute('data-id'));
        var runAct = function () {
          api('/api/admin', { action: act, id: id }).then(function (r2) {
            if (!r2.ok) { toast((r2.d && r2.d.message) || t('common.error')); return; }
            renderAdmin();
          });
        };
        if (act === 'delete' || act === 'del-channel') {
          askSheet(act === 'delete' ? t('admin.confirm') : (LANG === 'ar' ? 'تحذف القناة وكل منشوراتها؟' : 'Delete this channel and all its posts?'), runAct);
          return;
        }
        runAct();
      };
    }
  });
}

/* ---------- discover hub ---------- */
var OPP_KINDS = [['all', 'الكل', 'All'], ['job', 'وظائف', 'Jobs'], ['course', 'كورسات', 'Courses'], ['volunteer', 'تطوع', 'Volunteering'], ['nearby', 'قريب مني', 'Nearby']];
var COMM_NAV = [
  ['ask', 'pencil', 'شارك فكرة', 'Share an idea', 'اطرح فكرتك أو سؤالك على الناس', 'Share an idea or question', 1],
  ['feed', 'chat', 'المنشورات', 'Posts', 'ما ينشره الناس وتفاعلهم', 'What people post', 1],
  ['opps', 'briefcase', 'فرص', 'Opportunities', 'وظائف وكورسات وتطوع', 'Jobs, courses, volunteering', 1],
  ['skills', 'sparkle', 'سوق المهارات', 'Skills market', 'اعرض مهارتك أو ابحث عن واحدة', 'Offer or find a skill', 0],
  ['chans', 'people', 'القنوات', 'Channels', 'قنوات للقراءة فقط', 'One-way channels', 0],
  ['wfh', 'laptop', 'اشتغل من بيتك', 'Work from home', 'فرص عمل عن بعد', 'Remote work', 0],
  ['pages', 'flag', 'الصفحات', 'Pages', 'صفحات لأصحاب المشاريع', 'Pages for projects', 0],
  ['qa', 'poll', 'أسئلة مجهولة', 'Anonymous Q&A', 'اسأل من غير اسمك', 'Ask without your name', 0]
];
var OPP_FILTER = 'all';
function paintTiles() {
  try { paintTilesInner(); } catch (e) {
    try {
      var box = $('commNav');
      if (box && !box.innerHTML) {
        box.innerHTML = '<div class="hint" style="padding:16px">تعذّر عرض الأقسام الآن.<br><button class="mini" id="commRetry" style="margin-top:10px">إعادة المحاولة</button></div>';
        var rb = $('commRetry'); if (rb) rb.onclick = function () { paintTiles(); };
      }
    } catch (e2) {}
  }
}


function paintTilesInner() {
  var ar = lang() === 'ar';
  var fd = $('fdTitle'); if (fd) fd.textContent = ar ? 'المنشورات' : 'Posts';
  var cn = $('cnTitle'); if (cn) cn.textContent = ar ? 'القنوات' : 'Channels';
  var b1 = $('fdBack'); if (b1) b1.innerHTML = IC.back(22);
  var b2 = $('cnBack'); if (b2) b2.innerHTML = IC.back(22);
  var ct = $('commTitle'); if (ct) ct.textContent = ar ? 'المجتمع' : 'Community';
  var cs = $('commSub'); if (cs) cs.textContent = ar ? 'كل قسم في صفحة خاصة' : 'Each section on its own page';
  bindBacks();
  var fb = $('commFab'); if (fb) { fb.innerHTML = IC.sparkle(24); fb.setAttribute('aria-label', ar ? 'اكتب بالذكاء الاصطناعي' : 'Write with AI'); fb.onclick = function () { openHub('s-idea'); }; }
  var box = $('commNav'); if (!box) return;
  var h = '<div class="featgrid">', i, it;
  for (i = 0; i < COMM_NAV.length; i++) {
    it = COMM_NAV[i]; if (!it[6]) continue;
    h += '<button class="feat' + (i === 0 ? ' top' : '') + '" data-go="' + it[0] + '"><span class="featico">' + IC[it[1]](i === 0 ? 26 : 22) + '</span>' +
      '<span class="pcol"><b>' + E(ar ? it[2] : it[3]) + '</b><small>' + E(ar ? it[4] : it[5]) + '</small></span></button>';
  }
  h += '</div><div class="commmore">' + E(ar ? 'المزيد' : 'More') + '</div><div class="plist">';
  for (i = 0; i < COMM_NAV.length; i++) {
    it = COMM_NAV[i]; if (it[6]) continue;
    h += '<button data-go="' + it[0] + '"><span class="navico">' + IC[it[1]](19) + '</span>' +
      '<span class="pcol"><b>' + E(ar ? it[2] : it[3]) + '</b><small>' + E(ar ? it[4] : it[5]) + '</small></span>' +
      '<span class="setch">›</span></button>';
  }
  h += '</div>';
  box.innerHTML = h;
  var bs = box.querySelectorAll('[data-go]');
  for (var j = 0; j < bs.length; j++) {
    bs[j].onclick = function () {
      var g = this.getAttribute('data-go');
      if (g === 'feed') { show('s-feed', true); renderCommSegs(); renderCommBox(); loadCommunity(COMM_SPACE); return; }
      if (g === 'chans') { show('s-chans', true); loadChannels(); return; }
      openHub('s-' + g);
    };
  }
}

function renderQa() {
  var ar = LANG === 'ar';
  var t0 = $('qaTitle'); if (t0) t0.textContent = ar ? 'أسئلة مجهولة' : 'Anonymous Q&A';
  var bk = $('qaBack'); if (bk) { bk.innerHTML = IC.back(22); bk.onclick = function () { show('s-community'); }; }
  var box = $('qaBody'); if (!box) return;
  box.innerHTML = '<div class="hint">' + E(ar ? 'لحظة…' : 'Loading…') + '</div>';
  api('/api/qa').then(function (r) {
    if (!r.ok) { box.innerHTML = '<div class="empty"><b>' + E(ar ? 'تعذّر التحميل' : 'Could not load') + '</b></div>'; return; }
    var qs = r.d.questions || [], q = r.d.quota || {};
    var h = '<div class="qawrap">';
    h += '<div class="qanew"><textarea id="qaNew" maxlength="300" placeholder="' + E(ar ? 'اكتب سؤالك من غير اسمك…' : 'Ask without your name…') + '"></textarea>' +
      '<div class="qarow"><span class="qaleft">' + E(ar ? ('فاضل لك ' + arDigits(q.left || 0) + ' من ' + arDigits(q.limit || 20) + ' النهاردة') : ((q.left || 0) + ' of ' + (q.limit || 20) + ' left today')) + '</span>' +
      '<button class="btn qabtn" id="qaSend">' + E(ar ? 'اسأل' : 'Ask') + '</button></div></div>';
    if (!qs.length) h += '<div class="empty"><div class="ico">' + IC.people(46) + '</div><b>' + E(ar ? 'لا توجد أسئلة بعد' : 'No questions yet') + '</b><p>' + E(ar ? 'كن أول واحد يسأل' : 'Be the first to ask') + '</p></div>';
    for (var i = 0; i < qs.length; i++) h += qaCard(qs[i]);
    h += '</div>';
    box.innerHTML = h;
    bindQa(box, ar);
  });
}
function qaCard(q) {
  var ar = LANG === 'ar';
  var h = '<div class="qacard" data-q="' + q.id + '">' +
    '<div class="qahead"><span class="qaanon">?</span><b>' + E(ar ? 'سؤال مجهول' : 'Anonymous question') + '</b><i>' + E(ago(q.created_at)) + '</i></div>' +
    '<p class="qatext">' + richTxt(q.body) + '</p>';
  if ((q.answers || []).length) {
    h += '<div class="qaans">';
    for (var i = 0; i < q.answers.length; i++) h += '<div class="qaansrow"><span>' + richTxt(q.answers[i].body) + '</span></div>';
    h += '</div>';
  }
  h += '<div class="qarow2"><button data-qansw="' + q.id + '" class="qabtn2">' + E(ar ? 'رد' : 'Answer') + '</button>' +
    (q.mine ? '' : '<button data-qrep="' + q.id + '" class="qabtn2 qarep">' + E(ar ? 'بلّغ' : 'Report') + '</button>') + '</div>' +
    '<div class="qabox hidden" data-qbox="' + q.id + '"><input class="inp" maxlength="500" placeholder="' + E(ar ? 'اكتب ردك من غير اسمك…' : 'Answer anonymously…') + '"><button class="mini" data-qsend="' + q.id + '">' + E(ar ? 'ابعت' : 'Send') + '</button></div>' +
    '</div>';
  return h;
}
function bindQa(box, ar) {
  var s = $('qaSend');
  if (s) s.onclick = function () {
    var v = ($('qaNew').value || '').trim();
    if (v.length < 3) { toast(ar ? 'اكتب سؤالك الأول' : 'Write your question'); return; }
    api('/api/qa', { action: 'ask', body: v }).then(function (r) {
      if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
      renderQa();
    });
  };
  var a = box.querySelectorAll('[data-qansw]');
  for (var i = 0; i < a.length; i++) a[i].onclick = function () {
    var id = this.getAttribute('data-qansw');
    var b = box.querySelector('[data-qbox="' + id + '"]');
    if (b) { b.className = 'qabox' + (b.className.indexOf('hidden') >= 0 ? '' : ' hidden'); var inp = b.querySelector('input'); if (inp) inp.focus(); }
  };
  var sd = box.querySelectorAll('[data-qsend]');
  for (var j = 0; j < sd.length; j++) sd[j].onclick = function () {
    var id = Number(this.getAttribute('data-qsend'));
    var b = box.querySelector('[data-qbox="' + id + '"]');
    var v = b ? (b.querySelector('input').value || '').trim() : '';
    if (!v) { toast(ar ? 'اكتب ردك الأول' : 'Write your answer'); return; }
    api('/api/qa', { action: 'answer', qid: id, body: v }).then(function (r) {
      if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
      renderQa();
    });
  };
  var rp = box.querySelectorAll('[data-qrep]');
  for (var k = 0; k < rp.length; k++) rp[k].onclick = function () {
    var id = Number(this.getAttribute('data-qrep'));
    askSheet(ar ? 'تبلّغ عن السؤال ده؟ هيتشال فورًا والإدارة هتراجعه.' : 'Report this question?', function () {
      api('/api/qa', { action: 'report', qid: id }).then(function (r) {
        if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
        toast(ar ? 'اتشال، شكرًا ليك' : 'Removed'); renderQa();
      });
    });
  };
}
function openHub(id) {
  if (id === 's-opps') { show('s-opps'); renderOpps(); return; }
  if (id === 's-skills' || id === 's-wfh') { show(id); renderSkills(id); return; }
  if (id === 's-ask') { show('s-ask'); renderAsk(); return; }
  if (id === 's-qa') { show('s-qa'); renderQa(); return; }
  if (id === 's-idea') { show('s-idea'); renderIdea(); return; }
  if (id === 's-pages') { show('s-pages'); renderPages(); return; }
}

function hubHeader(screen, title) {
  var map = { 's-opps': ['opBack', 'opTitle'], 's-skills': ['skBack', 'skTitle'], 's-wfh': ['wfBack', 'wfTitle'], 's-ask': ['akBack', 'akTitle'], 's-idea': ['idBack', 'idTitle'], 's-pages': ['pgBack', 'pgTitle'] };
  var m = map[screen]; if (!m) return;
  var b = $(m[0]); if (b) b.innerHTML = IC.back(22);
  var ttl = $(m[1]); if (ttl) ttl.textContent = title;
}

function bindBacks() {
  var ids = ['opBack', 'skBack', 'wfBack', 'akBack', 'idBack', 'pgBack', 'fdBack', 'cnBack'];
  for (var i = 0; i < ids.length; i++) {
    var b = $(ids[i]);
    if (b && !b._bound) { b._bound = 1; b.onclick = function () { show('s-community'); }; }
  }
}

function renderOpps() {
  hubHeader('s-opps', lang() === 'ar' ? 'فرص' : 'Opportunities'); bindBacks();
  var box = $('oppsBody'); if (!box) return;
  var h = '<div class="chips">';
  for (var i = 0; i < OPP_KINDS.length; i++) {
    var k = OPP_KINDS[i];
    h += '<button class="chip' + (OPP_FILTER === k[0] ? ' on' : '') + '" data-opp="' + k[0] + '">' + E(lang() === 'ar' ? k[1] : k[2]) + '</button>';
  }
  h += '</div><div id="oppList" class="hint" style="padding:0 16px">' + E(t('common.loading')) + '</div><div class="hubcta"><button id="oppNew">' + E(lang() === 'ar' ? 'انشر فرصة' : 'Post an opportunity') + '</button></div>';
  box.innerHTML = h;
  var chips = box.querySelectorAll('[data-opp]');
  for (var j = 0; j < chips.length; j++) {
    chips[j].onclick = function () { OPP_FILTER = this.getAttribute('data-opp'); renderOpps(); };
  }
  $('oppNew').onclick = function () { hubPost('opp'); };
  api('/api/hub?what=opps').then(function (r) {
    var list = (r.d && r.d.opps) || [];
    if (OPP_FILTER !== 'all') list = list.filter(function (x) { return x.kind === OPP_FILTER; });
    var out = $('oppList'); if (!out) return;
    if (!list.length) { out.innerHTML = '<div class="empty" style="padding:40px 10px"><div class="ico">' + IC.briefcase(44) + '</div><b>' + E(lang() === 'ar' ? 'لا توجد فرص منشورة بعد' : 'No opportunities posted yet') + '</b><p>' + E(lang() === 'ar' ? 'ستظهر هنا الفرص التي ينشرها الناس.' : 'The first posted opportunity shows up here.') + '</p></div>'; return; }
    var hh = '';
    for (var k = 0; k < list.length; k++) {
      var o = list[k];
      hh += '<div class="hubcard"><h4>' + E(o.title) + '</h4><p>' + E(o.body) + '</p><div class="hmeta"><span>' + E(oppLabel(o.kind)) + '</span>' + (o.city ? '<span>· ' + E(o.city) + '</span>' : '') + '<span>· ' + E(o.user_name || o.user_username || '') + '</span><span>· ' + E(ago(o.created_at)) + '</span></div></div>';
    }
    out.innerHTML = hh;
  });
}

function oppLabel(k) {
  var ar = { job: 'وظيفة', course: 'كورس', volunteer: 'تطوع', nearby: 'قريب مني' };
  var en = { job: 'Job', course: 'Course', volunteer: 'Volunteering', nearby: 'Nearby' };
  return lang() === 'ar' ? (ar[k] || k) : (en[k] || k);
}

function renderSkills(screen) {
  var isWfh = screen === 's-wfh';
  var title = isWfh ? (lang() === 'ar' ? 'اشتغل من بيتك' : 'Work from home') : (lang() === 'ar' ? 'سوق المهارات' : 'Skills market');
  hubHeader(screen, title); bindBacks();
  var box = $(isWfh ? 'wfhBody' : 'skillsBody'); if (!box) return;
  var h = isWfh ? '<div class="hubcard" style="margin-top:8px"><h4>' + E(lang() === 'ar' ? 'اعرض مهارتك من المنزل' : 'Sell your skill from home') + '</h4><p>' + E(lang() === 'ar' ? 'اكتب مهارتك والسعر المناسب لك، وسيتواصل معك الناس في المحادثة.' : 'Write your skill and your price, and people reach you in chat.') + '</p></div>' : '';
  h += '<div id="skList" class="hint" style="padding:0 16px">' + E(t('common.loading')) + '</div><div class="hubcta"><button id="skNew">' + E(isWfh ? (lang() === 'ar' ? 'اعرض مهارتك' : 'Offer your skill') : (lang() === 'ar' ? 'اعرض مهارة' : 'List a skill')) + '</button></div>';
  box.innerHTML = h;
  var sn = $('skNew'); if (sn) sn.onclick = function () { hubPost('skill'); };
  api('/api/hub?what=skills').then(function (r) {
    var list = (r.d && r.d.skills) || [];
    var out = $('skList'); if (!out) return;
    if (!list.length) { out.innerHTML = '<div class="empty" style="padding:40px 10px"><div class="ico">' + IC.sparkle(44) + '</div><b>' + E(lang() === 'ar' ? 'لا توجد مهارات معروضة بعد' : 'No skills listed yet') + '</b><p>' + E(lang() === 'ar' ? 'اعرض مهارتك وكن الأول.' : 'Offer yours and be the first.') + '</p></div>'; return; }
    var hh = '';
    for (var k = 0; k < list.length; k++) {
      var x = list[k];
      hh += '<div class="hubcard"><h4>' + E(x.title) + '</h4><p>' + E(x.body) + '</p><div class="hmeta"><span>' + E(x.user_name || x.user_username || '') + '</span><span>· ' + E(ago(x.created_at)) + '</span></div></div>';
    }
    out.innerHTML = hh;
  });
}

function renderAsk() {
  hubHeader('s-ask', lang() === 'ar' ? 'شارك فكرة' : 'Share an idea'); bindBacks();
  var box = $('askBody'); if (!box) return;
  box.innerHTML = '<div class="hubcard" style="margin-top:8px"><h4>' + E(lang() === 'ar' ? 'اسأل أي سؤال' : 'Ask anything') + '</h4><p>' + E(lang() === 'ar' ? 'سؤالك بيتنشر من غير اسمك، وكل حد يقدر يرد مرة واحدة.' : 'Your question is posted without your name. Anyone can answer once.') + '</p></div>' +
    '<div id="akList" class="hint" style="padding:0 16px">' + E(t('common.loading')) + '</div><div class="hubcta"><button id="akNew">' + E(lang() === 'ar' ? 'اسأل سؤال' : 'Ask a question') + '</button></div>';
  $('akNew').onclick = function () { hubPost('ask'); };
  api('/api/hub?what=ask').then(function (r) {
    var list = (r.d && r.d.questions) || [];
    var out = $('akList'); if (!out) return;
    if (!list.length) { out.innerHTML = '<div class="empty" style="padding:40px 10px"><div class="ico">' + IC.question(44) + '</div><b>' + E(lang() === 'ar' ? 'لا توجد أسئلة بعد' : 'No questions yet') + '</b><p>' + E(lang() === 'ar' ? 'اسأل أول سؤال.' : 'Ask the first one.') + '</p></div>'; return; }
    var hh = '';
    for (var k = 0; k < list.length; k++) {
      var q = list[k];
      hh += '<div class="hubcard"><h4>' + E(q.body) + '</h4>' + (q.answer ? '<p style="opacity:.9">↳ ' + E(q.answer) + '</p>' : '<p style="opacity:.55">' + E(lang() === 'ar' ? 'لا يوجد رد بعد' : 'No answer yet') + '</p>') +
        '<div class="hmeta"><span>' + E(ago(q.created_at)) + '</span>' + (q.answer ? '' : '<button class="mini" data-ans="' + q.id + '">' + E(lang() === 'ar' ? 'رد' : 'Answer') + '</button>') + '</div></div>';
    }
    out.innerHTML = hh;
    var bs = out.querySelectorAll('[data-ans]');
    for (var j = 0; j < bs.length; j++) {
      bs[j].onclick = function () { askAnswer(Number(this.getAttribute('data-ans'))); };
    }
  });
}

function askAnswer(id) {
  var h = sheetHead(lang() === 'ar' ? 'ردك' : 'Your answer');
  h += '<div class="sbody"><textarea id="ansIn" class="hubinput" placeholder="' + E(lang() === 'ar' ? 'اكتب ردك' : 'Write your answer') + '"></textarea><div class="hubcta"><button id="ansGo">' + E(lang() === 'ar' ? 'ابعت' : 'Send') + '</button></div></div>';
  openSheet(h); bindSheetClose();
  $('ansGo').onclick = function () {
    var v = $('ansIn').value.trim(); if (v.length < 3) { toast(t('common.error')); return; }
    api('/api/hub', { action: 'ask-answer', id: id, body: v }).then(function (r) {
      if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
      closeSheet(); renderAsk();
    });
  };
}

function renderPages() {
  hubHeader('s-pages', lang() === 'ar' ? 'الصفحات' : 'Pages'); bindBacks();
  var box = $('pagesBody'); if (!box) return;
  box.innerHTML = '<div id="pgList" class="hint" style="padding:8px 16px">' + E(t('common.loading')) + '</div><div class="hubcta"><button id="pgNew">' + E(lang() === 'ar' ? 'إنشاء صفحة' : 'Create a page') + '</button></div>';
  $('pgNew').onclick = function () { hubPost('page'); };
  api('/api/hub?what=pages').then(function (r) {
    var list = (r.d && r.d.pages) || [];
    var out = $('pgList'); if (!out) return;
    if (!list.length) { out.innerHTML = '<div class="empty" style="padding:40px 10px"><div class="ico">' + IC.flag(44) + '</div><b>' + E(lang() === 'ar' ? 'لا توجد صفحات بعد' : 'No pages yet') + '</b><p>' + E(lang() === 'ar' ? 'أنشئ صفحة لعملك أو مشروعك.' : 'Create a page for your work or project.') + '</p></div>'; return; }
    var hh = '';
    for (var k = 0; k < list.length; k++) {
      var g = list[k];
      hh += '<div class="hubcard"><h4>' + E(g.name) + '</h4><p>' + E(g.bio || '') + '</p><div class="hmeta"><span>' + E(g.owner_name || g.owner_username || '') + '</span><span>· ' + E(ago(g.created_at)) + '</span></div></div>';
    }
    out.innerHTML = hh;
  });
}

function renderIdea() {
  hubHeader('s-idea', lang() === 'ar' ? 'فكرة' : 'Idea'); bindBacks();
  var box = $('ideaBody'); if (!box) return;
  var ar1 = lang() === 'ar';
  box.innerHTML = '<div class="ideacard">' +
    '<label class="idealbl">' + E(ar1 ? 'اكتب فكرتك' : 'Write your idea') + '</label>' +
    '<textarea id="ideaIn" placeholder="' + E(ar1 ? 'اكتب فكرتك في سطرين' : 'Write your idea in a couple of lines') + '"></textarea>' +
    '<div class="chips" style="padding:12px 0 0"><button class="chip on" data-tone="post">' + E(ar1 ? 'منشور' : 'Post') + '</button><button class="chip" data-tone="idea">' + E(ar1 ? 'فكرة مشروع' : 'Project idea') + '</button><button class="chip" data-tone="ad">' + E(ar1 ? 'إعلان' : 'Announcement') + '</button></div>' +
    '<button class="btn" id="ideaGo">' + E(ar1 ? 'اكتبها' : 'Write it') + '</button></div>' +
    '<div class="ideaans"><b>' + E(ar1 ? 'الإجابة' : 'Answer') + '</b>' +
    '<div id="ideaOut"><p class="ideaph">' + E(ar1 ? 'الإجابة تظهر هنا.' : 'The answer appears here.') + '</p></div></div>' +
    '<p class="ideaNote" id="ideaNote"></p>';
  var tone = 'post';
  var cs = box.querySelectorAll('[data-tone]');
  for (var i = 0; i < cs.length; i++) {
    cs[i].onclick = function () {
      tone = this.getAttribute('data-tone');
      for (var j = 0; j < cs.length; j++) cs[j].className = 'chip';
      this.className = 'chip on';
    };
  }
  $('ideaGo').onclick = function () { ideaWrite(tone); };
  $('ideaNote').textContent = lang() === 'ar'
    ? 'فكرة بتكتب لك بموديل ذكاء اصطناعي، وفيه حد يومي للكتابة وللصور. لو الحد خلص بترجع للصياغة الجاهزة.'
    : 'Idea writes with an AI model. There is a daily limit for writing and for images; when it runs out it falls back to built-in wording.';
  var caps = document.createElement('div');
  caps.className = 'ideaCaps'; caps.id = 'ideaCaps';
  box.appendChild(caps);
  ideaLoadUsage();
}

var IDEA_USAGE = null;

function ideaCaps() {
  var box = $('ideaCaps'); if (!box) return;
  if (!IDEA_USAGE) { box.textContent = ''; return; }
  var ar = lang() === 'ar';
  var t2 = IDEA_USAGE.text, im = IDEA_USAGE.image;
  box.innerHTML = '<span>' + E(ar ? 'الكتابة اليوم: ' + t2.left + ' من ' + t2.cap : 'Writing today: ' + t2.left + ' of ' + t2.cap) + '</span>' +
    '<span>' + E(ar ? 'الصور اليوم: ' + im.left + ' من ' + im.cap : 'Images today: ' + im.left + ' of ' + im.cap) + '</span>';
}

function ideaLoadUsage() {
  api('/api/idea').then(function (r) {
    if (!r.ok || !r.d || !r.d.usage) return;
    IDEA_USAGE = r.d.usage; ideaCaps();
  });
}

function ideaTemplate(v, tone) {
  var ar = lang() === 'ar';
  var head = tone === 'idea' ? (ar ? 'فكرة مشروع: ' : 'Project idea: ') : tone === 'ad' ? (ar ? 'إعلان: ' : 'Announcement: ') : '';
  var lines = ar
    ? [head + v, '', 'إذا كانت لديك خبرة في هذا الموضوع أو ترغب في المشاركة، فاكتب في التعليقات.', 'وأي رأي أو ملاحظة قبل أن نبدأ، شاركونا بها.']
    : [head + v, '', 'If you have experience here or want to join, reply below.', 'Any thoughts before we start, say them.'];
  return lines.join('\n');
}

function ideaWrite(tone) {
  var v = ($('ideaIn') && $('ideaIn').value || '').trim();
  var ar = lang() === 'ar';
  if (v.length < 4) { toast(ar ? 'اكتب فكرتك الأول' : 'Write your idea first'); return; }
  var out = $('ideaOut');
  out.innerHTML = '<div class="ideaOut" style="opacity:.55">' + E(ar ? 'بيكتب…' : 'Writing…') + '</div>';
  var btn = $('ideaGo'); if (btn) btn.disabled = true;
  api('/api/idea', { kind: 'text', text: v, tone: tone }).then(function (r) {
    if (btn) btn.disabled = false;
    var d = (r && r.d) || {};
    if (d.usage) { IDEA_USAGE = d.usage; ideaCaps(); }
    if (r && r.ok && d.text) { ideaRender(d.text, v, true, ''); return; }
    ideaRender(ideaTemplate(v, tone), v, false, d.reason || 'error');
  });
}

function ideaRender(body, src, usedModel, reason) {
  var ar = lang() === 'ar';
  var why = usedModel
    ? (ar ? 'مكتوبة بموديل ذكاء اصطناعي. اقراها قبل ما تنشرها.' : 'Written by an AI model. Read it before posting.')
    : (reason === 'cap'
      ? (ar ? 'بلغت حد الكتابة اليوم، فاستخدمت الصياغة الجاهزة.' : 'Daily limit reached, so built-in wording was used.')
      : (ar ? 'الموديل غير متاح الآن، فاستخدمت الصياغة الجاهزة.' : 'Model unavailable, so built-in wording was used.'));
  var h = '<div class="ideaOut" id="ideaText">' + E(body) + '</div>';
  h += '<div class="ideaNote">' + E(why) + '</div>';
  h += '<div class="hubcta" style="padding-top:12px"><button id="ideaCopy">' + (ar ? 'نسخ' : 'Copy') + '</button> <button id="ideaPost">' + (ar ? 'انشره في المجتمع' : 'Post it in community') + '</button></div>';
  h += '<div class="hubcta" style="padding-top:10px"><button id="ideaImg" class="mini">' + (ar ? 'اعمل صورة للفكرة' : 'Make an image for it') + '</button></div>';
  h += '<div id="ideaImgOut"></div>';
  $('ideaOut').innerHTML = h;
  var cp = $('ideaCopy');
  if (cp) cp.onclick = function () { try { navigator.clipboard.writeText(body); toast(ar ? 'تم النسخ' : 'Copied'); } catch (e) { toast(t('common.error')); } };
  var po = $('ideaPost');
  if (po) po.onclick = function () {
    api('/api/community', { action: 'post', space: COMM_SPACE || 'girls', body: body }).then(function (r) {
      if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
      toast(ar ? 'تم النشر' : 'Posted');
    });
  };
  var ib = $('ideaImg');
  if (ib) ib.onclick = function () { ideaImage(src); };
}

function ideaImage(src) {
  var ar = lang() === 'ar';
  var out = $('ideaImgOut'); if (!out) return;
  var b = $('ideaImg'); if (b) b.disabled = true;
  out.innerHTML = '<div class="ideaNote">' + E(ar ? 'جارٍ تجهيز الصورة… قد يستغرق بضع ثوانٍ.' : 'Making the image, this can take a few seconds.') + '</div>';
  api('/api/idea', { kind: 'image', text: src }).then(function (r) {
    if (b) b.disabled = false;
    var d = (r && r.d) || {};
    if (d.usage) { IDEA_USAGE = d.usage; ideaCaps(); }
    if (r && r.ok && d.photo_id) {
      out.innerHTML = '<img class="ideaImg" src="/api/photo?id=' + d.photo_id + '" alt="">';
      return;
    }
    out.innerHTML = '<div class="ideaNote">' + E(d.message || (ar ? 'لم أتمكن من عمل الصورة الآن. حاول بعد قليل.' : 'Could not make the image right now.')) + '</div>';
  });
}

function hubPost(kind) {
  var ar = lang() === 'ar';
  var title = kind === 'opp' ? (ar ? 'فرصة جديدة' : 'New opportunity') : kind === 'skill' ? (ar ? 'مهارة جديدة' : 'New skill') : kind === 'page' ? (ar ? 'صفحة جديدة' : 'New page') : (ar ? 'سؤال' : 'Question');
  var h = sheetHead(title);
  h += '<div class="sbody">';
  if (kind === 'opp') {
    h += '<div class="chips" id="kindChips" style="padding:0 0 8px">';
    for (var i = 1; i < OPP_KINDS.length; i++) h += '<button class="chip' + (i === 1 ? ' on' : '') + '" data-kd="' + OPP_KINDS[i][0] + '">' + E(ar ? OPP_KINDS[i][1] : OPP_KINDS[i][2]) + '</button>';
    h += '</div><input id="hpTitle" class="hubinput" placeholder="' + (ar ? 'العنوان' : 'Title') + '">';
  }
  if (kind === 'skill' || kind === 'page') h += '<input id="hpTitle" class="hubinput" placeholder="' + (kind === 'page' ? (ar ? 'اسم الصفحة' : 'Page name') : (ar ? 'المهارة' : 'Skill')) + '">';
  h += '<textarea id="hpBody" class="hubinput" placeholder="' + (kind === 'ask' ? (ar ? 'سؤالك' : 'Your question') : (ar ? 'التفاصيل' : 'Details')) + '"></textarea>';
  if (kind === 'opp') h += '<input id="hpCity" class="hubinput" placeholder="' + (ar ? 'المدينة (اختياري)' : 'City (optional)') + '">';
  h += '<div class="hubcta" style="padding:10px 0 0"><button id="hpGo">' + (ar ? 'متابعة' : 'Continue') + '</button></div></div>';
  openSheet(h); bindSheetClose();
  var kd = 'job';
  var kcs = $('sheet').querySelectorAll('[data-kd]');
  for (var j = 0; j < kcs.length; j++) {
    kcs[j].onclick = function () { kd = this.getAttribute('data-kd'); for (var z = 0; z < kcs.length; z++) kcs[z].className = 'chip'; this.className = 'chip on'; };
  }
  $('hpGo').onclick = function () {
    var ttl = $('hpTitle') ? $('hpTitle').value.trim() : '';
    var body = $('hpBody').value.trim();
    var city = $('hpCity') ? $('hpCity').value.trim() : '';
    var act = kind === 'opp' ? 'opp-post' : kind === 'skill' ? 'skill-post' : kind === 'page' ? 'page-create' : 'ask-post';
    if (body.length < 3) { toast(t('common.error')); return; }
    publishReview({ kind: kind, act: act, title: ttl, body: body, city: city, kd: kd });
  };
}

/* ---------- publish approval (موافقة النشر) ---------- */
function publishReview(v) {
  var ar = lang() === 'ar';
  var where = v.kind === 'opp' ? (ar ? 'قسم فرص' : 'Opportunities')
    : v.kind === 'skill' ? (ar ? 'سوق المهارات' : 'Skills market')
    : v.kind === 'page' ? (ar ? 'الصفحات' : 'Pages') : (ar ? 'الأسئلة' : 'Questions');
  var h = sheetHead(ar ? 'موافقة النشر' : 'Publish approval');
  h += '<div class="sbody">';
  h += '<p class="pubnote">' + (ar
    ? 'راجع المحتوى قبل النشر. سيظهر في ' + where + ' لكل من يفتح التطبيق، باسمك واسم المستخدم، ولا يمكن تحديد من يراه بعد النشر.'
    : 'Review this before it goes out. It will show in ' + where + ' to anyone using the app, under your name and username, and you cannot choose who sees it after publishing.') + '</p>';
  h += '<div class="hubcard pubprev">' + (v.title ? '<h4>' + E(v.title) + '</h4>' : '') +
    '<p>' + E(v.body) + '</p><div class="hmeta">' +
    (v.kind === 'opp' ? '<span>' + E(oppLabel(v.kd)) + '</span>' : '') +
    (v.city ? '<span>· ' + E(v.city) + '</span>' : '') +
    '<span>· ' + E((ME && ME.name) || '') + (ME && ME.username ? ' (@' + E(ME.username) + ')' : '') + '</span></div></div>';
  h += '<label class="pubchk" id="pubChkRow"><input type="checkbox" id="pubOk"><span>' + (ar
    ? 'أوافق على نشر هذا المحتوى علنًا باسمي'
    : 'I approve publishing this publicly under my name') + '</span></label>';
  h += '<div class="row2 pubrow"><button class="mini ghost" id="pubBack">' + (ar ? 'رجوع للتعديل' : 'Edit') + '</button>' +
    '<button class="mini on" id="pubGo" disabled>' + (ar ? 'نشر الآن' : 'Publish now') + '</button></div>';
  h += '</div>';
  openSheet(h); bindSheetClose();
  $('pubBack').onclick = function () { closeSheet(); hubPost(v.kind); };
  var ok = $('pubOk'), go = $('pubGo'), row = $('pubChkRow');
  function sync() {
    var on = !!ok.checked;
    go.disabled = !on;
    go.className = 'mini' + (on ? ' on' : '');
    row.className = 'pubchk' + (on ? ' checked' : '');
  }
  ok.onchange = sync; row.onclick = function (e) { if (e.target !== ok) { ok.checked = !ok.checked; } sync(); };
  sync();
  go.onclick = function () {
    if (!ok.checked) return;
    var payload = { action: v.act, title: v.title, body: v.body, city: v.city, kind: v.kd, name: v.title, bio: v.body, approve: true };
    go.disabled = true;
    api('/api/hub', payload).then(function (r) {
      if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); go.disabled = false; return; }
      closeSheet();
      if (v.kind === 'opp') renderOpps();
      else if (v.kind === 'skill') renderSkills('s-skills');
      else if (v.kind === 'page') renderPages();
      else renderAsk();
      toast(ar ? 'تم النشر بعد موافقتك' : 'Published with your approval');
      api('/api/hub', { action: 'badge-check' });
    });
  };
}

function paintBadges(box) {
  if (!box) return;
  api('/api/hub?what=badges').then(function (r) {
    var list = (r.d && r.d.badges) || [];
    var h = '';
    for (var i = 0; i < list.length; i++) h += '<span class="badgechip' + (list[i].got ? ' on' : '') + '">' + E(lang() === 'ar' ? list[i].ar : list[i].en) + '</span>';
    box.innerHTML = h;
  });
}

/* ---------- polling ---------- */
function startPoll(id) {
  stopPoll();
  POLLT = setInterval(function () {
    if (CURSCREEN !== 's-thread' || !CUR || CUR.id !== id) return;
    loadThread(false);
    ping(true);
  }, DATA_SAVER ? 12000 : 3200);
}
function stopPoll() { if (POLLT) { clearInterval(POLLT); POLLT = null; } }
var PINGT = null;
function ping(typing) {
  if (!ME) return;
  api('/api/ping', { typing: !!typing }).then(function (r) { if (r.ok && r.d.now) window._srvNow = r.d.now; });
}
function startPing() {
  if (PINGT) return;
  ping(false);
  PINGT = setInterval(function () {
    ping(false);
    if (CURSCREEN === 's-chats') loadChats();
    if (CURSCREEN === 's-stories') loadStories();
  }, 20000);
}
function stopPing() { if (PINGT) { clearInterval(PINGT); PINGT = null; } }

/* ---------- boot ---------- */
function bindStatic() {
  $('authLang').onclick = toggleLang;
  $('btnLang').onclick = toggleLang;
  $('btnDark').onclick = function () { setDark(!document.body.classList.contains('dark'), true); };
  $('btnNew').onclick = newSheet;
  var fbg = $('fabBg'); if (fbg) fbg.onclick = function () { closeFab(); };
  var me0 = $('btnMe'); if (me0) me0.onclick = function () { show('s-profile', true); renderProfile(); };
  $('btnSearch').onclick = function () { show('s-search'); renderSearchScreen(); setTimeout(function () { $('qMsgs').focus(); }, 120); };
  var qm = $('qMic'); if (qm) qm.onclick = function () { searchVoice(); };
  $('nvStories').onclick = function () { show('s-stories'); loadStories(); };
  var nvMeB = $('nvMe'); if (nvMeB) nvMeB.onclick = function () { show('s-profile'); renderProfile(); };
  $('nvChats').onclick = function () { show('s-chats'); loadChats(); };
  $('nvCommunity').onclick = function () { show('s-community'); loadCommunity(COMM_SPACE); };
  var nvR = $('nvReels'); if (nvR) nvR.onclick = function () { show('s-reels'); openReels(); };
  $('nvCalls').onclick = function () { show('s-calls'); };
  $('thBack').onclick = function () {
    draftSaveNow(); threadSearchClose(); vroomStop(); stopPoll(); CUR = null; show('s-chats'); loadChats(); loadGroups();
    if (ARCH_BACK) { ARCH_BACK = false; setTimeout(function () { try { openArchived(); } catch (e) {} }, 80); }
  };
  $('thMenu').onclick = chatMenu;
  if ($('thTamin')) { $('thTamin').innerHTML = '<span style="font-size:19px;line-height:1">\uD83D\uDEE1\uFE0F</span>'; $('thTamin').title = 'اطمن عليا'; $('thTamin').setAttribute('aria-label','اطمن عليا'); $('thTamin').onclick = taminSheet; }
  var mb0 = $('msgs');
  if (mb0 && !mb0.__taminBound) {
    mb0.__taminBound = true;
    mb0.addEventListener('click', function (ev) {
      var el = ev.target && ev.target.closest ? ev.target.closest('[data-taminok]') : null;
      if (!el) return;
      ev.preventDefault(); taminReply();
    });
  }
  if ($('thSearch')) $('thSearch').onclick = function () { threadSearchOpen(); };
  if ($('thSearchX')) $('thSearchX').onclick = function () { threadSearchClose(); };
  if ($('thSearchIn')) {
    $('thSearchIn').oninput = function () { threadSearchType(); };
    $('thSearchIn').onfocus = function () { var b = $('thResults'); if (b && TS.list.length && b.innerHTML) b.classList.remove('hidden'); };
    $('thSearchIn').onkeydown = function (ev) {
      if (ev.key === 'Enter') { ev.preventDefault(); threadSearchGo(ev.shiftKey ? -1 : 1); }
      if (ev.key === 'Escape') { ev.preventDefault(); threadSearchClose(); }
    };
  }
  if ($('thPrev')) $('thPrev').onclick = function () { threadSearchGo(-1); };
  if ($('thNext')) $('thNext').onclick = function () { threadSearchGo(1); };
  $('btnPhoto').onclick = pickPhoto;
  $('btnMain').onclick = function () {
    if (this.getAttribute('data-mode') === 'send') sendText(); else toggleRec();
  };
  $('recSend').onclick = function () { stopRec(true); };
  $('recCancel').onclick = function () { stopRec(false); };
  if ($('btnSticker')) $('btnSticker').onclick = stickerSheet;
  if ($('btnEmoji')) $('btnEmoji').onclick = emojiSheet;
  if ($('archFab')) $('archFab').onclick = openArchived;
  if ($('gcEnd')) $('gcEnd').onclick = gcLeave;
  if ($('gcMute')) $('gcMute').onclick = gcToggleMute;
  if ($('gcCam')) $('gcCam').onclick = gcToggleCam;
  if ($('lvBack')) $('lvBack').onclick = function () { show('s-chats'); };
  if ($('lvStart')) $('lvStart').onclick = function () { lvStartHost(true); };
  if ($('lvEnd')) $('lvEnd').onclick = lvEnd;
  if ($('lvSend')) $('lvSend').onclick = lvSend;
  if ($('lvMsg')) $('lvMsg').onkeydown = function (e) { if (e.key === 'Enter') lvSend(); };
  $('btnMore').onclick = function () {
    var h = sheetHead(t('menu.more'));
    h += '<div class="shlist"><button data-m="doc">' + IC.copy(20) + '<span>' + E(t('menu.document')) + '</span></button>' +
      '<button data-m="video">' + IC.play(20) + '<span>' + E(LANG === 'ar' ? 'فيديو' : 'Video') + '</span></button>' +
      '<button data-m="stk">' + IC.sticker(20) + '<span>' + E(t('stk.title')) + '</span></button>' +
      '<button data-m="live">' + IC.play(20) + '<span>' + E(LANG === 'ar' ? 'بث مباشر' : 'Live') + '</span></button>' +
      '<button data-m="poll">' + IC.poll(20) + '<span>' + E(t('menu.poll')) + '</span></button>' +
      '<button data-m="order">' + IC.copy(20) + '<span>' + E(LANG === 'ar' ? 'طلب أو فاتورة' : 'Order / invoice') + '</span></button>' +
      '<button data-m="sched">' + IC.clock(20) + '<span>' + E(t('menu.schedule')) + '</span></button>' +
      '<button data-m="liveLoc">' + F('<path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/><circle cx="12" cy="10" r="4.6" stroke-dasharray="2 2"/>',20) + '<span>' + E(LANG === 'ar' ? 'موقع مباشر' : 'Live location') + '</span></button>' +
      ((CUR && CUR.type === 'group') ? '' : '<button data-m="loc">' + F('<path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/>',20) + '<span>' + E(LANG === 'ar' ? 'الموقع' : 'Location') + '</span></button>') +
      '<button data-m="opts">' + IC.more(20) + '<span>' + E(t('menu.title')) + '</span></button></div>';
    openSheet(h); bindSheetClose();
    var bs = $('sheet').querySelectorAll('[data-m]');
    for (var i = 0; i < bs.length; i++) {
      bs[i].onclick = function () {
        var a = this.getAttribute('data-m'); closeSheet();
        if (a === 'doc') pickDocument();
        if (a === 'video') pickVideo();
        if (a === 'stk') stickerSheet();
        if (a === 'live') { closeSheet(); openLive(); }
        if (a === 'poll') pollSheet();
        if (a === 'order') orderSheet();
        if (a === 'sched') schedSheet();
        if (a === 'loc') sendLocation();
        if (a === 'liveLoc') liveLocSheet();
        if (a === 'opts') chatMenu();
      };
    }
  };
  var mi = $('msgInput');
  mi.addEventListener('input', function () {
    var box = $('msgs');
    var atBottom = box ? (box.scrollHeight - box.scrollTop - box.clientHeight < 48) : false;
    mi.style.height = 'auto'; mi.style.height = Math.min(144, mi.scrollHeight) + 'px';
    if (box && atBottom) box.scrollTop = box.scrollHeight;
    var now = Date.now();
    if (now - LAST_TYPING > 5000) { LAST_TYPING = now; ping(true); }
    mainMode();
    mnCheck();
    clearTimeout(DRAFT_T);
    DRAFT_T = setTimeout(draftSaveNow, 400);
  });
  $('sheetWrap').onclick = function (e) { if (e.target === this) closeSheet(); };
  document.addEventListener('click', function (ev) {
    var el = ev.target && ev.target.closest ? ev.target.closest('[data-story]') : null;
    if (!el) return;
    ev.preventDefault();
    ev.stopPropagation();
    openStoryByUsername(el.getAttribute('data-story'));
  }, true);

  $('storyView').addEventListener('click', function (e) {
    if (!STORY_VIEW) return;
    if (e.target.closest('.svq, .x, input, textarea, button, .qansrow')) return;
    var r = this.getBoundingClientRect();
    if (e.clientX < r.width * 0.3) { STORY_VIEW.i = Math.max(0, STORY_VIEW.i - 1); paintStory(); }
    else if (!e.target.closest('.x')) nextStory();
  });
  $('loginForm').onsubmit = function (e) {
    e.preventDefault(); authErr('');
    var u = $('lgUser').value.trim(), p = $('lgPass').value;
    if (!u || !p) { authErr(t('common.error')); return; }
    $('lgBtn').disabled = true;
    api('/api/login', { username: u, password: p, dev: DEV }).then(function (r) {
      $('lgBtn').disabled = false;
      if (!r.ok) { authErr((r.d && r.d.message) || t('common.error')); return; }
      afterAuth(r.d.user);
    });
  };
  $('signupForm').onsubmit = function (e) {
    e.preventDefault(); authErr('');
    var gsel = document.querySelector('#suGender button.on');
    var b = { name: $('suName').value.trim(), username: $('suUser').value.trim(), phone: $('suPhone').value.trim(), password: $('suPass').value, gender: gsel ? gsel.getAttribute('data-g') : '' };
    if (!b.name || !b.username || !b.password) { authErr(t('common.error')); return; }
    $('suBtn').disabled = true;
    api('/api/signup', b).then(function (r) {
      $('suBtn').disabled = false;
      if (!r.ok) { authErr((r.d && r.d.message) || t('common.error')); return; }
      afterAuth(r.d.user);
      recoverySheet(r.d.recovery_code);
    });
  };
  $('toReset').onclick = resetSheet;
  var gbox = $('suGender');
  if (gbox) {
    var gb = gbox.querySelectorAll('button');
    for (var gi = 0; gi < gb.length; gi++) {
      gb[gi].onclick = function () {
        for (var gj = 0; gj < gb.length; gj++) gb[gj].className = '';
        this.className = 'on';
      };
    }
  }
}
function recoverySheet(code) {
  var h = sheetHead(t('auth.recoveryTitle'));
  h += '<div class="sbody"><p class="note">' + E(t('auth.recoveryBody')) + '</p><div class="codebox">' + E(code) + '</div>' +
    '<button class="btn" id="rcCopy">' + E(t('auth.recoveryCopy')) + '</button>' +
    '<button class="btn ghost" id="rcDone">' + E(t('auth.recoveryDone')) + '</button></div>';
  openSheet(h);
  $('rcCopy').onclick = function () { try { navigator.clipboard.writeText(code); toast(t('profile.copied')); } catch (e) {} };
  $('rcDone').onclick = closeSheet;
}
function resetSheet() {
  var h = sheetHead(t('auth.resetTitle'));
  h += '<div class="sbody"><input id="rsU" placeholder="' + E(t('auth.username')) + '" autocapitalize="none">' +
    '<input id="rsC" placeholder="' + E(t('auth.resetCode')) + '" autocapitalize="characters">' +
    '<input id="rsP" type="password" placeholder="' + E(t('auth.resetNew')) + '">' +
    '<button class="btn" id="rsGo">' + E(t('auth.resetGo')) + '</button></div>';
  openSheet(h); bindSheetClose();
  $('rsGo').onclick = function () {
    api('/api/reset', { username: $('rsU').value.trim(), code: $('rsC').value.trim(), password: $('rsP').value }).then(function (r) {
      if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
      closeSheet();
      api('/api/me').then(function (m) { if (m.d && m.d.user) afterAuth(m.d.user); });
    });
  };
}
function paintHdrIcons() {
  var d = document.body.classList.contains('dark');
  var b = $('btnDark'); if (b) b.innerHTML = d ? IC.sun(20) : IC.moon(20);
  var s = $('btnSearch'); if (s) s.innerHTML = IC.search(20);
  var nw = $('btnNew'); if (nw) nw.innerHTML = IC.plus(20);
  var fb = $('fabNew');
  if (fb) { fb.innerHTML = FABOPEN ? IC.close(24) : IC.plus(25); fb.onclick = toggleFab; fb.className = 'fab' + (FABOPEN ? ' open' : ''); }
  renderFabMenu();
  var t2 = $('thBack'); if (t2) t2.innerHTML = IC.back(22);
  var tm = $('thMenu'); if (tm) tm.innerHTML = IC.more(20);
  var ts = $('thSearch'); if (ts) ts.innerHTML = IC.search(20);
  var ph = $('btnPhoto'); if (ph) ph.innerHTML = IC.image(21);

  var mr = $('btnMore'); if (mr) mr.innerHTML = IC.plus(21);
  var sk = $('btnSticker'); if (sk) sk.innerHTML = F('<path d="M12 2.6a9.4 9.4 0 1 0 6.9 15.8l-7.3-7.3a1.2 1.2 0 0 1-.3-1.2l1.6-6.6c.1-.4.5-.7.9-.7H12Z" opacity=".55"/><path d="M12 2.6a9.4 9.4 0 1 0 6.9 15.8h-4.4a2.5 2.5 0 0 1-2.5-2.5V2.6Z"/>', 20);
  mainMode();
  var rs = $('recSend'); if (rs) rs.innerHTML = IC.send(17);
  var av = $('thAv'); if (av && !av.querySelector('img') && !av.textContent.trim()) av.textContent = '?';
}
function boot() {
  var storedDark = null;
  try { storedDark = localStorage.getItem('kc_dark'); } catch (e) {}
  if (storedDark === '1' || (storedDark === null && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.body.classList.add('dark');
  }
  if (window.matchMedia) {
    try {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (ev) {
        var s2 = null;
        try { s2 = localStorage.getItem('kc_dark'); } catch (e) {}
        if (s2 === null) { document.body.classList.toggle('dark', ev.matches); paintHdrIcons(); }
      });
    } catch (e) {}
  }
  paintBrand(); bindStatic(); paintHdrIcons(); applyLang();
  /* One push-only service worker: it does not cache and does not intercept requests,
     so it cannot reload the page or serve a stale shell. Older workers are replaced. */
  if ('serviceWorker' in navigator) {
    try {
      navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(function () {});
      if (window.caches && caches.keys) {
        caches.keys().then(function (ks) { for (var ki = 0; ki < ks.length; ki++) { caches.delete(ks[ki]); } }).catch(function () {});
      }
    } catch (e) {}
  }
  fetch('/config.json').then(function (r) { return r.json(); }).then(function (c) {
    CFG = c || CFG; paintBrand();
  }).catch(function () {});
  setTimeout(hideSplash, 2600);
  var cachedMe = cacheGet('kc_me');
  if (cachedMe) {
    ME = cachedMe;
    try {
      applyTheme(cachedMe.theme || 'teal');
      $('auth').classList.add('hidden');
      $('app').classList.remove('hidden');
      paintNav(); hydrateChats(); show('s-chats');
      setTimeout(hideSplash, 300);
    } catch (e) {}
  }
  document.addEventListener('visibilitychange', function () {
    var svgs = document.querySelectorAll('#hdrMark svg');
    for (var i = 0; i < svgs.length; i++) {
      try { document.hidden ? svgs[i].pauseAnimations() : svgs[i].unpauseAnimations(); } catch (e) {}
    }
  });
  api('/api/me').then(function (r) {
    var u = r.d && r.d.user;
    var seg = location.pathname.replace(/^\/+|\/+$/g, '');
    var isUser = seg && seg.indexOf('.') < 0 && seg.indexOf('/') < 0 && seg !== 'index.html';
    if (u) {
      afterAuth(u);
      var invCode = new URLSearchParams(location.search).get('invite');
      if (invCode) {
        try { history.replaceState(null, '', location.pathname); } catch (e) {}
        setTimeout(function () { inviteAccept(invCode); }, 500);
      }
      if (isUser && seg.toLowerCase() !== String(u.username).toLowerCase()) openUser(seg);
    } else {
      authMode(false);
      if (isUser) { TARGET = seg; authErr(t('auth.sub')); }
    }
    setTimeout(hideSplash, Math.max(0, 620 - (Date.now() - BOOT_T0)));
  }).catch(function () { setTimeout(hideSplash, Math.max(0, 620 - (Date.now() - BOOT_T0))); });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
/* ---------- installed-app behaviour ---------- */
function isStandalone() {
  try {
    if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) return true;
    if (window.matchMedia && window.matchMedia('(display-mode: fullscreen)').matches) return true;
    if (window.matchMedia && window.matchMedia('(display-mode: minimal-ui)').matches) return true;
  } catch (e) {}
  return navigator.standalone === true;
}
/* Keep the layout on the visible area so the message box sits on top of the keyboard. */
function syncViewport() {
  var vv = window.visualViewport;
  var lay = Math.round(window.innerHeight || document.documentElement.clientHeight || 0);
  var vis = vv ? Math.round(vv.height) : lay;
  var h = lay ? Math.min(lay, vis) : vis;
  var kb = vv ? Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop)) : 0;
  var open = kb > 90;
  document.documentElement.style.setProperty('--vvh', h + 'px');
  document.documentElement.style.setProperty('--kb', kb + 'px');
  if (open !== document.body.classList.contains('kb-open')) {
    document.body.classList.toggle('kb-open', open);
    if (open) { var m = document.getElementById('msgs'); if (m) m.scrollTop = m.scrollHeight; }
  }
  if (open) { var m2 = document.getElementById('msgs'); if (m2 && m2.scrollHeight - m2.scrollTop - m2.clientHeight < 120) m2.scrollTop = m2.scrollHeight; }
}
var KC_HIDDEN_AT = 0;
document.addEventListener('visibilitychange', function () {
  if (document.hidden) { KC_HIDDEN_AT = Date.now(); return; }
  if (lockOn() && KC_HIDDEN_AT && (Date.now() - KC_HIDDEN_AT) > 60000) lockApp();
});
window.addEventListener('resize', syncViewport);
if (window.visualViewport) {
  window.visualViewport.addEventListener('resize', syncViewport);
  window.visualViewport.addEventListener('scroll', syncViewport);
}
document.addEventListener('focusin', function (e) {
  var t = e.target;
  if (t && (t.tagName === 'TEXTAREA' || (t.tagName === 'INPUT' && t.type === 'text'))) setTimeout(syncViewport, 60);
});
document.addEventListener('focusout', function () { setTimeout(syncViewport, 120); });

var INSTALL_EVT = null;
function hideInstBar() {
  var b = document.getElementById('instBar');
  if (b) b.remove();
  document.body.classList.remove('hasinst');
  try { localStorage.setItem('kc_inst_hide', '1'); } catch (e) {}
}
function showInstBar() {
  if (isStandalone() || document.getElementById('instBar')) return;
  try { if (localStorage.getItem('kc_inst_hide') === '1') return; } catch (e) {}
  var ar = LANG === 'ar';
  var d = document.createElement('div');
  d.id = 'instBar'; d.className = 'instbar';
  d.innerHTML = '<div class="ic">' + IC.plus(18) + '</div><div class="tx"><b>' + E(ar ? 'ثبّت التطبيق على جهازك' : 'Install the app') + '</b>' +
    E(ar ? 'يفتح كتطبيق مستقل بدون شريط العنوان' : 'Opens standalone, without the address bar') + '</div>' +
    '<button class="go" id="instGo">' + E(ar ? 'تثبيت' : 'Install') + '</button>' +
    '<button class="x" id="instX" aria-label="' + E(ar ? 'إغلاق' : 'Close') + '">' + IC.close(16) + '</button>';
  if (CURSCREEN !== 's-chats') d.style.display = 'none';
  document.body.appendChild(d);
  document.body.classList.add('hasinst');
  document.getElementById('instX').onclick = hideInstBar;
  document.getElementById('instGo').onclick = function () {
    if (INSTALL_EVT) { INSTALL_EVT.prompt(); INSTALL_EVT = null; hideInstBar(); return; }
    installHelpSheet();
  };
}
function installHelpSheet() {
  var ar = LANG === 'ar';
  var h = sheetHead(ar ? 'تثبيت التطبيق' : 'Install the app');
  h += '<div class="sbody">' + (ar
    ? '<p class="note">على أندرويد (كروم): اضغط قائمة النقاط الثلاث ثم «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».<br><br>على الآيفون (سفاري): اضغط زر المشاركة ثم «إضافة إلى الشاشة الرئيسية».</p>'
    : '<p class="note">Android (Chrome): open the three-dot menu, then Install app or Add to Home screen.<br><br>iPhone (Safari): tap Share, then Add to Home Screen.</p>') +
    '<button class="btn" id="ihOk">' + E(ar ? 'حسناً' : 'OK') + '</button></div>';
  openSheet(h); bindSheetClose();
  document.getElementById('ihOk').onclick = closeSheet;
}
window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); INSTALL_EVT = e; showInstBar(); });
window.addEventListener('appinstalled', function () { hideInstBar(); try { localStorage.removeItem('kc_inst_hide'); } catch (e) {} });
setTimeout(function () { if (ME) showInstBar(); }, 4000);
syncViewport();
/* The UI is an app, not a document: no Android long-press search sheet outside text fields. */
document.addEventListener('contextmenu', function (e) {
  var t = e.target;
  if (t && t.closest && t.closest('input,textarea,[contenteditable="true"]')) return;
  e.preventDefault();
});
document.addEventListener('selectstart', function (e) {
  var t = e.target;
  if (t && t.closest && t.closest('input,textarea,[contenteditable="true"],.codebox')) return;
  e.preventDefault();
});

/* ---------- reels ---------- */
var REELS = { list: [], loaded: false, muted: true, seen: {}, maxBytes: 3800 * 1024 };
var REEL_SRC = {
  app: ['From this app', 'من هذا التطبيق'],
  free: ['Free clip', 'مقطع حر'],
  tiktok: ['From TikTok', 'من تيك توك'],
  facebook: ['From Facebook', 'من فيسبوك'],
  instagram: ['From Instagram', 'من إنستغرام'],
  mixkit: ['Mixkit', 'Mixkit'],
  coverr: ['Coverr', 'Coverr'],
  nasa: ['NASA', 'NASA']
};
var REEL_CLIPS = [{"s":"Mixkit","t":"Aerial view of the glass corporate buildings of a big city at night","u":"https://mixkit.co/free-stock-video/aerial-view-of-the-glass-corporate-buildings-of-a-big-49845/","l":"Mixkit Stock Video Free License"},{"s":"Coverr","t":"A road through the hills","u":"https://coverr.co/videos/a-road-through-the-hills-4pvck6kfn9","l":"Coverr License"},{"s":"NASA","t":"Earth Views from the International Space Station","u":"https://images.nasa.gov/details/Earth Views from the International Space Station","l":"NASA Media Usage Guidelines (public domain)"},{"s":"Mixkit","t":"Waterfall in forest","u":"https://mixkit.co/free-stock-video/waterfall-in-forest-2213/","l":"Mixkit Stock Video Free License"},{"s":"Coverr","t":"Walking to the mountain top","u":"https://coverr.co/videos/walking-to-the-mountain-top-q0cbjupqo6","l":"Coverr License"},{"s":"NASA","t":"September 10, 2014 X1.6 flare","u":"https://images.nasa.gov/details/GSFC_20140911_SDO_m11651_Flare","l":"NASA Media Usage Guidelines (public domain)"},{"s":"Mixkit","t":"Vegetables into the pan in slow motion","u":"https://mixkit.co/free-stock-video/vegetables-into-the-pan-in-slow-motion-49231/","l":"Mixkit Stock Video Free License"},{"s":"Coverr","t":"A man walks into a street and looks around confidently","u":"https://coverr.co/videos/a-man-walks-into-a-street-and-looks-around-confidently-z1qh1im2yq","l":"Coverr License"},{"s":"NASA","t":"SOFIA Reveals New View of Milky Way’s Center","u":"https://images.nasa.gov/details/ARC-20200103-AAV3244-SOFIA-GalacticCenter-RptrPkg-NASAWeb","l":"NASA Media Usage Guidelines (public domain)"},{"s":"Mixkit","t":"Green vailed chameleon seen from one side","u":"https://mixkit.co/free-stock-video/green-vailed-chameleon-seen-from-one-side-1489/","l":"Mixkit Stock Video Free License"},{"s":"Coverr","t":"Sunrise in costa rica","u":"https://coverr.co/videos/sunrise-in-costa-rica-hm7pvl1bat","l":"Coverr License"},{"s":"NASA","t":"Welcome to the Ionosphere","u":"https://images.nasa.gov/details/GSFC_20171107_Ionosphere_m12532_ICON","l":"NASA Media Usage Guidelines (public domain)"},{"s":"Mixkit","t":"Children playing with a dancing fountain","u":"https://mixkit.co/free-stock-video/children-playing-with-a-dancing-fountain-3469/","l":"Mixkit Stock Video Free License"},{"s":"Coverr","t":"Sailing in the sea","u":"https://coverr.co/videos/sailing-in-the-sea-9j1lks8j2a","l":"Coverr License"},{"s":"Mixkit","t":"One on one in a soccer game","u":"https://mixkit.co/free-stock-video/one-on-one-in-a-soccer-game-43483/","l":"Mixkit Stock Video Free License"},{"s":"Coverr","t":"Sunset in indonesia","u":"https://coverr.co/videos/sunset-in-indonesia-uenjvel2vl","l":"Coverr License"},{"s":"Mixkit","t":"Natural landscape with a road at sunset","u":"https://mixkit.co/free-stock-video/natural-landscape-with-a-road-at-sunset-50267/","l":"Mixkit Stock Video Free License"},{"s":"Coverr","t":"Student studying at her home office","u":"https://coverr.co/videos/student-studying-at-her-home-office-z2w9yo0e6v","l":"Coverr License"}]
var REEL_SRC_INFO = [
  { n: 'Mixkit', c: 7, lic: 'Mixkit Stock Video Free License', u: 'https://mixkit.co/license/#videoFree' },
  { n: 'Coverr', c: 7, lic: 'Coverr License', u: 'https://coverr.co/license' },
  { n: 'NASA', c: 4, lic: 'NASA Media Usage Guidelines (public domain)', u: 'https://www.nasa.gov/nasa-brand-center/images-and-media/' }
];
function openAllClips() {
  var ar = LANG === 'ar';
  var h = sheetHead(ar ? 'كل المقاطع ومصادرها' : 'All clips and sources') + '<div class="sbody"><div class="srclist">';
  for (var i = 0; i < REEL_CLIPS.length; i++) {
    var c = REEL_CLIPS[i];
    h += '<button class="srcrow" data-srcurl="' + E(c.u) + '"><b>' + E(c.t) + '</b><span>' + E(c.s) + ' · ' + E(c.l) + '</span></button>';
  }
  h += '</div></div>';
  openSheet(h); bindSheetClose();
  Array.prototype.forEach.call($('sheet').querySelectorAll('[data-srcurl]'), function (b) {
    b.onclick = function () { window.open(b.getAttribute('data-srcurl'), '_blank'); };
  });
}
function openReelSources() {
  var ar = LANG === 'ar';
  var h = sheetHead(ar ? 'مصادر الفيديوهات' : 'Video sources') + '<div class="sbody">' +
    '<div class="srcnote">' + E(ar ? 'كل المقاطع مستضافة داخل التطبيق، ولا يُحمّل أي مقطع من سيرفر خارجي. جميعها تحت تراخيص تسمح بالنسخ والعرض.' : 'Every clip is hosted inside the app; none is loaded from another server. All are under licenses that allow copying and display.') + '</div>';
  for (var i = 0; i < REEL_SRC_INFO.length; i++) {
    var x = REEL_SRC_INFO[i];
    h += '<button class="srcrow" data-srcurl="' + E(x.u) + '"><b>' + E(x.n) + '</b><span>' + E(x.c + (ar ? ' مقاطع' : ' clips')) + ' · ' + E(x.lic) + '</span></button>';
  }
  h += '<button class="rowbtn" id="srcAll">' + IC.link(19) + '<span>' + E(ar ? 'كل المقاطع بلينكاتها' : 'All clips with links') + '</span></button>' +
       '<div class="srcfoot">' + E(ar ? 'آخر تحديث: ٨ ديسمبر ٢٠٢٦' : 'Updated: 8 Dec 2026') + '</div></div>';
  openSheet(h); bindSheetClose();
  Array.prototype.forEach.call($('sheet').querySelectorAll('[data-srcurl]'), function (b) {
    b.onclick = function () { window.open(b.getAttribute('data-srcurl'), '_blank'); };
  });
  var al = $('srcAll'); if (al) al.onclick = openAllClips;
}
function reelSrcLabel(k) { var v = REEL_SRC[k] || REEL_SRC.app; return LANG === 'ar' ? v[1] : v[0]; }
function reelNum(n) { return fmtShort(n); }

function openReels() {
  var pb = $('reelPost');
  if (pb) pb.onclick = openReelPost;
  var f = $('reelsFeed');
  if (f && !f.__bound) {
    f.__bound = 1;
    f.onclick = reelTap;
    f.addEventListener('scroll', reelScroll, { passive: true });
  }
  if (!REELS.tab) REELS.tab = reelTabGet();
  paintReelTabs();
  if (!REELS.loaded || REELS.loadedTab !== REELS.tab) {
    reelBusy(true);
    loadReels();
  } else { sizeReels(); }
  setTimeout(sizeReels, 60);
}
function sizeReels() {
  var f = $('reelsFeed'); if (!f) return;
  var bn = document.querySelector('.bn');
  var nh = (bn && bn.style.display !== 'none') ? Math.round(bn.getBoundingClientRect().height) : 0;
  var vh = Math.round((window.visualViewport && window.visualViewport.height) || window.innerHeight || 0);
  var top = Math.round(f.getBoundingClientRect().top);
  var h = Math.max(300, vh - Math.max(0, top) - nh);
  f.style.height = h + 'px';
  var cs = f.querySelectorAll('.reel');
  for (var i = 0; i < cs.length; i++) cs[i].style.height = h + 'px';
}
window.addEventListener('resize', function () { if (CURSCREEN === 's-reels') sizeReels(); });

function isExtId(id) { return String(id).charAt(0) === 'x'; }
function rid(v) { var s = String(v); return isExtId(s) ? s : Number(s); }
function extToReel(x, i) {
  return { id: 'x' + i, ext: 1, ext_src: x.src, poster: x.poster, caption: x.caption, src: (x.source || 'free'),
    user: { name: x.name, username: x.username }, likes: 0, comments: 0, saves: 0, shares: 0, views: 0,
    liked: 0, saved: 0, src_label: x.src_label };
}
function extLoc() {
  if (!REELS.loc) { try { REELS.loc = JSON.parse(localStorage.getItem('kcReelLoc') || '{}') || {}; } catch (e) { REELS.loc = {}; } }
  return REELS.loc;
}
function extSaveLoc() { try { localStorage.setItem('kcReelLoc', JSON.stringify(extLoc())); } catch (e) {} }
function loadExtReels(done) {
  if (REELS.extDone) { done(); return; }
  fetch('/feed.json').then(function (r) { return r.json(); }).then(function (j) {
    var ex = (j.reels || []).map(extToReel);
    var loc = extLoc();
    for (var i = 0; i < ex.length; i++) {
      var st = loc[ex[i].id];
      if (st) { ex[i].liked = st.liked ? 1 : 0; ex[i].likes = st.liked ? 1 : 0; ex[i].saved = st.saved ? 1 : 0; ex[i].saves = st.saved ? 1 : 0; }
    }
    REELS.list = REELS.list.concat(ex);
    REELS.extDone = 1;
    done();
  }).catch(function () { REELS.extDone = 1; done(); });
}
function reelTabGet() { try { return localStorage.getItem('kc_reel_tab') || 'you'; } catch (e) { return 'you'; } }
function reelTabSet(v) { try { localStorage.setItem('kc_reel_tab', v); } catch (e) {} }
var RTAB_LBL = {
  you: ['For you', 'لك'],
  following: ['Following', 'متابَعين'],
  top: ['Most active', 'الأكثر تفاعل']
};
function paintReelTabs() {
  var ar = LANG === 'ar';
  var box = $('reelTabs'); if (!box) return;
  var cur = REELS.tab || 'you';
  var bs = box.querySelectorAll('[data-rtab]');
  for (var i = 0; i < bs.length; i++) {
    var k = bs[i].getAttribute('data-rtab');
    bs[i].textContent = ar ? RTAB_LBL[k][1] : RTAB_LBL[k][0];
    bs[i].classList.toggle('on', k === cur);
    bs[i].onclick = function () {
      var t = this.getAttribute('data-rtab');
      if (t === (REELS.tab || 'you')) return;
      REELS.tab = t; reelTabSet(t); REELS.onlySaved = false;
      REELS.loaded = false; REELS.list = [];
      paintReelTabs();
      reelBusy(true);
      loadReels();
    };
  }
}
function reelBusy(on) {
  var f = $('reelsFeed'); if (!f) return;
  var b = document.getElementById('reelBusyBar');
  if (!on) { if (b) b.parentNode.removeChild(b); return; }
  if (b) return;
  var d = document.createElement('div');
  d.id = 'reelBusyBar';
  d.className = 'rbusy';
  d.innerHTML = '<span class="netdot"></span>';
  f.appendChild(d);
}
function loadReels(cb) {
  var tab = REELS.tab || 'you';
  api(tab === 'you' ? '/api/reels' : '/api/reels?tab=' + encodeURIComponent(tab)).then(function (r) {
    reelBusy(false);
    if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
    if (tab !== (REELS.tab || 'you')) return;
    REELS.list = r.d.reels || [];
    if (r.d.max_bytes) REELS.maxBytes = r.d.max_bytes;
    REELS.loaded = true;
    REELS.loadedTab = tab;
    if (tab === 'you') loadExtReels(function () { paintReels(); if (cb) cb(); });
    else { paintReels(); if (cb) cb(); }
  });
}
function extAct(id, kind, btn) {
  var r = reelById(id); if (!r) return;
  var st = extLoc()[id] || (extLoc()[id] = { liked: 0, saved: 0 });
  if (kind === 'like') { st.liked = st.liked ? 0 : 1; r.liked = st.liked; r.likes = st.liked; }
  else if (kind === 'save') { st.saved = st.saved ? 0 : 1; r.saved = st.saved; r.saves = st.saved; if (st.saved) toast(t('reel.saved') || (LANG === 'ar' ? 'اتحفظ في حسابك' : 'Saved')); }
  else if (kind === 'cm') { toast(LANG === 'ar' ? 'التعليقات على المقاطع الحرة غير متاحة بعد' : 'Comments on free clips are not available yet'); return; }
  extSaveLoc();
  if (btn) {
    btn.classList.toggle('on', !!(kind === 'like' ? r.liked : r.saved));
    var b = btn.querySelector('b'); if (b) b.textContent = reelNum(kind === 'like' ? r.likes : r.saves);
  }
}
function reelHideList() { try { return JSON.parse(localStorage.getItem('kc_reel_hide') || '[]') || []; } catch (e) { return []; } }
function reelHidden(id) { return reelHideList().indexOf(String(id)) >= 0; }
function reelHideSave(id) {
  var l = reelHideList();
  if (l.indexOf(String(id)) < 0) l.push(String(id));
  try { localStorage.setItem('kc_reel_hide', JSON.stringify(l)); } catch (e) {}
}
function reelNotInterested(id) {
  var ar = LANG === 'ar';
  reelHideSave(id);
  if (!isExtId(id)) api('/api/reel-act', { id: id, act: 'hide' }).catch(function () {});
  var cards = document.querySelectorAll('#reelsFeed .reel[data-rid="' + id + '"]');
  for (var i = 0; i < cards.length; i++) cards[i].remove();
  toast(ar ? 'تمام، هنشيل الريلز زي ده' : 'Got it, fewer reels like this');
}
function reelById(id) {
  for (var i = 0; i < REELS.list.length; i++) if (REELS.list[i].id === id) return REELS.list[i];
  return null;
}
function reelHTML(r) {
  var ar = LANG === 'ar';
  var cap = r.caption ? '<div class="rCap">' + E(r.caption) + '</div>' : '';
  return '<div class="reel" data-rid="' + r.id + '">' +
    '<div class="rStage"><video class="rVid" data-src="' + E(r.ext ? r.ext_src : ('/api/photo?id=' + r.media_id)) + '"' +
      (r.poster ? ' poster="' + E(r.poster) + '"' : '') + ' playsinline webkit-playsinline muted loop preload="metadata"></video>' +
    '<button class="rWatch" data-watch="' + r.id + '" aria-label="' + E(ar ? 'تشغيل' : 'Play') + '"><i>' + IC.play(30) + '</i></button>' +
    '<button class="rSnd" data-mute="1" aria-label="' + E(ar ? 'الصوت' : 'Sound') + '">' + (REELS.muted ? IC.volOff(22) : IC.volOn(22)) + '</button></div>' +
    '<div class="rBot">' +
    '<div class="rRail">' +
      '<button class="rb' + (r.liked ? ' on' : '') + '" data-like="' + r.id + '" aria-label="' + E(ar ? 'إعجاب' : 'Like') + '">' + IC.heart(30) + '<b>' + reelNum(r.likes) + '</b></button>' +
      '<button class="rb" data-cm="' + r.id + '" aria-label="' + E(ar ? 'التعليقات' : 'Comments') + '">' + IC.chat(30) + '<b>' + reelNum(r.comments) + '</b></button>' +
      '<button class="rb' + (r.saved ? ' on' : '') + '" data-rsave="' + r.id + '" aria-label="' + E(ar ? 'حفظ' : 'Save') + '">' + IC.down(29) + '<b>' + reelNum(r.saves || 0) + '</b></button>' +
      '<button class="rb" data-sh="' + r.id + '" aria-label="' + E(ar ? 'مشاركة' : 'Share') + '">' + IC.send(27) + '<b>' + reelNum(r.shares || 0) + '</b></button>' +
    '</div>' +
    '<div class="rFoot">' +
      '<div class="rWho">' +
        '<button class="rAv" data-who="' + E(r.user.username) + '" aria-label="' + E(r.user.name) + '">' +
          (r.ext ? '<span class="av sm extav">' + IC.tri(19) + '</span>' : avHTML(r.user.name, r.user.username, r.user.avatar_id, 'sm')) + '</button>' +
        '<div class="rNm"><b>' + E(r.user.name) + '</b><small dir="ltr">@' + E(r.user.username) + '</small></div>' +
      '</div>' +
      cap +
      '<div class="rMeta">' +
        (r.ext ? '' : '<span class="rViews">' + IC.play(12) + '<b>' + reelNum(r.views || 0) + '</b></span>') +
        '<span class="rSrc">' + E(reelSrcLabel(r.src)) + '</span>' +
      '</div>' +
      (r.ext ? '' : '<button class="rMore" data-menu="' + r.id + '" aria-label="' + E(ar ? 'المزيد' : 'More') + '">' + IC.more(20) + '</button>') +
    '</div>' +
    '</div></div>';
}
function paintReels() {
  var ar = LANG === 'ar';
  var f = $('reelsFeed'); if (!f) return;
  var sv = $('reelSaved');
  if (sv) {
    var n = reelSavedList().length;
    sv.classList.toggle('on', !!REELS.onlySaved);
    sv.innerHTML = '<span>' + E(ar ? 'المحفوظة' : 'Saved') + (n ? ' ' + fmtShort(n) : '') + '</span>';
  }
  var src0 = REELS.list.filter(function (x) { return !reelHidden(x.id); });
  if (REELS.onlySaved) src0 = src0.filter(function (x) { return reelSaved(x.id); });
  if (REELS.onlySaved && !src0.length) {
    f.innerHTML = '<div class="rEmpty"><div class="rEmptyI">' + IC.down(34) + '</div><b>' + E(ar ? 'لا توجد ريلز محفوظة' : 'No saved reels') +
      '</b><span>' + E(ar ? 'اضغط زر التحميل في أي ريل لحفظه ومشاهدته بدون إنترنت.' : 'Tap the save button on any reel to keep it for offline.') + '</span></div>';
    sizeReels();
    return;
  }
  if (!REELS.list.length) {
    var tt = REELS.tab || 'you';
    var msg = tt === 'following'
      ? [ar ? 'لا توجد ريلز ممن تتابعهم' : 'No reels from people you follow', ar ? 'تابع أحدًا وسترى مقاطعه هنا.' : 'Follow someone to see their reels here.']
      : (tt === 'top'
        ? [ar ? 'لا توجد ريلز بعد' : 'No reels yet', ar ? 'أول ما ينزل ريلز هتظهر هنا بالأكثر تفاعل.' : 'Reels show up here, most active first.']
        : [ar ? 'لا توجد ريلز بعد' : 'No reels yet', ar ? 'انشر أول ريل من زر «ريل» بالأعلى.' : 'Post the first one with the Reel button above.']);
    f.innerHTML = '<div class="rEmpty"><div class="rEmptyI">' + IC.play(34) + '</div><b>' + E(msg[0]) + '</b><span>' + E(msg[1]) + '</span></div>';
    sizeReels();
    return;
  }
  var h = '';
  for (var i = 0; i < src0.length; i++) h += reelHTML(src0[i]);
  f.innerHTML = h;
  sizeReels();
  f.scrollTop = 0;
  setTimeout(reelAuto, 140);
}
function reelPauseOthers(keep) {
  var all = document.querySelectorAll('#reelsFeed .reel');
  for (var i = 0; i < all.length; i++) {
    if (all[i] === keep) continue;
    var v = all[i].querySelector('.rVid');
    if (v) { try { v.pause(); } catch (e) {} }
    all[i].classList.remove('playing');
  }
}
function reelPlay(card) {
  var v = card.querySelector('.rVid');
  if (!v) return;
  var rr = reelById(Number(card.getAttribute('data-rid')));
  if (rr && reelSaved(rr.id) && (!navigator.onLine || !v.getAttribute('src'))) { if (reelPlaySaved(card, rr)) return; }
  if (!v.getAttribute('src')) v.src = v.getAttribute('data-src');
  v.muted = !!REELS.muted;
  var p = v.play();
  if (p && p.catch) p.catch(function () {});
  card.classList.add('playing');
  reelPauseOthers(card);
  reelView(Number(card.getAttribute('data-rid')), card);
  reelPreload(card);
  reelTrim(card);
}
function reelPreload(card) {
  var n = card.nextElementSibling;
  if (!n || !n.classList || n.className.indexOf('reel') < 0) return;
  var v = n.querySelector('.rVid');
  if (!v || v.getAttribute('src')) return;
  var src = v.getAttribute('data-src');
  if (!src) return;
  try { v.preload = 'auto'; v.src = src; } catch (e) {}
}
function reelTrim(card) {
  var all = document.querySelectorAll('#reelsFeed .reel');
  var idx = -1;
  for (var i = 0; i < all.length; i++) if (all[i] === card) { idx = i; break; }
  if (idx < 0) return;
  for (var j = 0; j < all.length; j++) {
    if (Math.abs(j - idx) <= 2) continue;
    var v = all[j].querySelector('.rVid');
    if (!v || !v.getAttribute('src')) continue;
    try { v.pause(); v.removeAttribute('src'); v.load(); } catch (e) {}
  }
}
var REEL_SCROLL_T = null;
function reelScroll() {
  var f = $('reelsFeed'); if (!f) return;
  if (REEL_SCROLL_T) clearTimeout(REEL_SCROLL_T);
  REEL_SCROLL_T = setTimeout(reelAuto, 140);
  var vh = f.clientHeight || 1;
  var cards = f.querySelectorAll('.reel');
  for (var i = 0; i < cards.length; i++) {
    var c = cards[i];
    var r = c.getBoundingClientRect();
    var fr = f.getBoundingClientRect();
    var visible = r.top < fr.bottom - 80 && r.bottom > fr.top + 80;
    if (!visible) {
      var v = c.querySelector('.rVid');
      if (v) { try { v.pause(); } catch (e) {} }
      c.classList.remove('playing');
      if (Math.abs(r.top - fr.top) > vh * 1.6 && v && v.getAttribute('src')) {
        v.removeAttribute('src');
        try { v.load(); } catch (e) {}
      }
    }
  }
}
function reelTap(ev) {
  var t2 = ev.target;
  if (!t2 || !t2.closest) return;
  var card = t2.closest('.reel');
  var w = t2.closest('[data-watch]');
  if (w && card) {
    if (REELS.muted) {
      REELS.muted = false;
      var sb = document.querySelectorAll('#reelsFeed [data-mute]');
      for (var si = 0; si < sb.length; si++) sb[si].innerHTML = IC.volOn(22);
    }
    reelPlay(card); return;
  }
  var lk = t2.closest('[data-like]');
  if (lk) { reelLike(rid(lk.getAttribute('data-like')), lk); return; }
  var cm = t2.closest('[data-cm]');
  if (cm) { openReelComments(rid(cm.getAttribute('data-cm'))); return; }
  var sh = t2.closest('[data-sh]');
  if (sh) { openReelShare(rid(sh.getAttribute('data-sh'))); return; }
  var sc = t2.closest('.rSrc');
  if (sc) {
    var cc = t2.closest('.reel'), cr = cc ? reelById(rid(cc.getAttribute('data-rid'))) : null;
    if (cr && cr.ext) { openReelSources(); return; }
  }
  var mu = t2.closest('[data-mute]');
  if (mu) {
    REELS.muted = !REELS.muted;
    var sbs = document.querySelectorAll('#reelsFeed [data-mute]');
    for (var sk = 0; sk < sbs.length; sk++) sbs[sk].innerHTML = REELS.muted ? IC.volOff(22) : IC.volOn(22);
    var vs = document.querySelectorAll('#reelsFeed .rVid');
    for (var i = 0; i < vs.length; i++) vs[i].muted = REELS.muted;
    return;
  }
  var who = t2.closest('[data-who]');
  if (who) {
    var wc = who.closest('.reel'), wr = wc ? reelById(rid(wc.getAttribute('data-rid'))) : null;
    if (wr && wr.ext) { toast(LANG === 'ar' ? 'مقاطع حرة — مقاطع مجانية من Mixkit، لا حساب هنا' : 'Free clips from Mixkit'); return; }
    openUser(who.getAttribute('data-who')); return;
  }
  var rs = t2.closest('[data-rsave]');
  if (rs) { reelSave(rid(rs.getAttribute('data-rsave')), rs); return; }
  var mn = t2.closest('[data-menu]');
  if (mn) { openReelMenu(Number(mn.getAttribute('data-menu'))); return; }
  var sv = t2.closest('[data-save]');
  if (sv) { toggleReelSave(Number(sv.getAttribute('data-save')), sv); return; }
  var dl = t2.closest('[data-del]');
  if (dl) { reelDelete(Number(dl.getAttribute('data-del'))); return; }
  if (card) {
    var vid = card.querySelector('.rVid');
    if (vid && vid.getAttribute('src')) {
      if (vid.paused) { var p = vid.play(); if (p && p.catch) p.catch(function () {}); card.classList.add('playing'); reelPauseOthers(card); }
      else { vid.pause(); card.classList.remove('playing'); }
    }
  }
}
function reelAtTop() {
  var f = $('reelsFeed'); if (!f) return null;
  var fr = f.getBoundingClientRect();
  var cards = f.querySelectorAll('.reel'), best = null, bd = 1e9;
  for (var i = 0; i < cards.length; i++) {
    var r = cards[i].getBoundingClientRect();
    var d = Math.abs(r.top - fr.top);
    if (d < bd) { bd = d; best = cards[i]; }
  }
  if (!best || bd > 40) return null;
  return best;
}
function reelAuto() {
  if (CURSCREEN !== 's-reels' || REELS.onlySaved) return;
  var c = reelAtTop(); if (!c) return;
  if (c.classList.contains('playing')) return;
  reelPlay(c);
}
function reelView(id, card) {
  if (typeof id !== 'number' || !isFinite(id)) return;
  if (REELS.seen[id]) return;
  REELS.seen[id] = 1;
  api('/api/reel-act', { id: id, act: 'view' }).then(function (res) {
    if (!res.ok || !res.d || !res.d.counts) return;
    var rr = reelById(id);
    if (rr) rr.views = res.d.counts.views;
    if (card) {
      var b = card.querySelector('.rViews b');
      if (b) b.textContent = reelNum(res.d.counts.views);
    }
  }).catch(function () {});
}
function reelSave(id, btn) {
  if (isExtId(id)) { extAct(id, 'save', btn); return; }
  var r = reelById(id); if (!r) return;
  var act = r.saved ? 'unsave' : 'save';
  api('/api/reel-act', { id: id, act: act }).then(function (res) {
    if (!res.ok || !res.d || !res.d.counts) { toast((res.d && res.d.message) || t('common.error')); return; }
    r.saved = !!res.d.counts.saved;
    r.saves = res.d.counts.saves;
    if (btn) {
      btn.classList.toggle('on', r.saved);
      var b = btn.querySelector('b'); if (b) b.textContent = reelNum(r.saves);
    }
    toast(LANG === 'ar' ? (r.saved ? 'اتحفظ في حسابك' : 'اتشال من المحفوظات') : (r.saved ? 'Saved' : 'Removed'));
  });
}
function reelCount(id, key, val) {
  var r = reelById(id); if (!r) return;
  r[key] = val;
  var cards = document.querySelectorAll('#reelsFeed .reel[data-rid="' + id + '"]');
  for (var i = 0; i < cards.length; i++) {
    var sel = key === 'shares' ? '[data-sh]' : (key === 'saves' ? '[data-rsave]' : (key === 'likes' ? '[data-like]' : '[data-cm]'));
    var b = cards[i].querySelector(sel + ' b');
    if (b) b.textContent = reelNum(val);
  }
}
function openReelMenu(id) {
  var ar = LANG === 'ar';
  var r = reelById(id); if (!r) return;
  var saved = reelSaved(r.id);
  var h = sheetHead(ar ? 'خيارات الريل' : 'Reel options');
  h += '<div class="shlist">' +
    '<button id="rmSave">' + IC.down(20) + '<span>' + E(ar ? (saved ? 'إلغاء حفظ الفيديو' : 'حفظ الفيديو') : (saved ? 'Remove saved video' : 'Save video')) + '</span></button>' +
    '<button id="rmLink">' + IC.link(20) + '<span>' + E(ar ? 'نسخ رابط الريل' : 'Copy reel link') + '</span></button>' +
    '<button id="rmHide">' + IC.close(20) + '<span>' + E(ar ? 'غير مهتم' : 'Not interested') + '</span></button>' +

    '<button id="rmMute">' + (REELS.muted ? IC.volOn(20) : IC.volOff(20)) + '<span>' + E(ar ? (REELS.muted ? 'تشغيل الصوت' : 'كتم الصوت') : (REELS.muted ? 'Turn sound on' : 'Mute')) + '</span></button>' +
    (r.mine ? '<button id="rmDel" class="danger">' + IC.trash(20) + '<span>' + E(ar ? 'حذف الريل' : 'Delete reel') + '</span></button>' : '') +
    '</div>';
  openSheet(h); bindSheetClose();
  $('rmSave').onclick = function () { closeSheet(); toggleReelSave(r.id, null); setTimeout(paintReels, 400); };
  $('rmLink').onclick = function () {
    var link = 'https://lammah-app.pages.dev/?reel=' + r.id;
    var done = function () { toast(ar ? 'تم نسخ الرابط' : 'Link copied'); reelShareCount(id); };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(done, done);
      else done();
    } catch (e) { done(); }
    closeSheet();
  };

  var hb = $('rmHide');
  if (hb) hb.onclick = function () { closeSheet(); setTimeout(function () { reelNotInterested(r.id); }, 200); };
  $('rmMute').onclick = function () {
    closeSheet();
    REELS.muted = !REELS.muted;
    var vs = document.querySelectorAll('#reelsFeed .rVid');
    for (var i = 0; i < vs.length; i++) vs[i].muted = REELS.muted;
    toast(ar ? (REELS.muted ? 'الصوت مقفول' : 'الصوت شغال') : (REELS.muted ? 'Sound off' : 'Sound on'));
  };
  var db = $('rmDel');
  if (db) db.onclick = function () { closeSheet(); setTimeout(function () { reelDelete(r.id); }, 220); };
}
var RCACHE = 'kc-reels-v1';
function reelSavedList() {
  try { return JSON.parse(localStorage.getItem('kc_reel_saved') || '[]'); } catch (e) { return []; }
}
function reelSavedSet(list) {
  try { localStorage.setItem('kc_reel_saved', JSON.stringify(list)); } catch (e) {}
}
function reelSaved(id) { return reelSavedList().indexOf(Number(id)) >= 0; }
function reelURL(r) { return '/api/photo?id=' + r.media_id; }
function toggleReelSave(id, btn) {
  var r = reelById(id); if (!r) return;
  var ar = LANG === 'ar';
  var list = reelSavedList();
  var has = list.indexOf(id) >= 0;
  if (has) {
    if ('caches' in window) caches.open(RCACHE).then(function (c) { return c.delete(reelURL(r)); }).catch(function () {});
    reelSavedSet(list.filter(function (x) { return x !== id; }));
    if (btn) btn.classList.remove('on');
    toast(ar ? 'تم إلغاء الحفظ' : 'Removed from saved');
    return;
  }
  if (!('caches' in window)) { toast(ar ? 'الحفظ بدون إنترنت غير مدعوم على هذا المتصفح' : 'Offline saving is not supported in this browser'); return; }
  toast(ar ? 'جارٍ الحفظ…' : 'Saving…');
  fetch(reelURL(r)).then(function (res) {
    if (!res.ok) throw new Error('bad');
    return caches.open(RCACHE).then(function (c) { return c.put(reelURL(r), res.clone()).then(function () { return true; }); });
  }).then(function () {
    list.push(id); reelSavedSet(list);
    if (btn) btn.classList.add('on');
    toast(ar ? 'تم الحفظ. هيتشاف بدون إنترنت.' : 'Saved. Plays offline.');
  }).catch(function () {
    toast(ar ? 'تعذّر الحفظ. جرّب تاني.' : 'Could not save. Try again.');
  });
}
function reelPlaySaved(card, r) {
  var v = card.querySelector('.rVid');
  if (!v || !r) return false;
  if (!('caches' in window)) return false;
  caches.open(RCACHE).then(function (c) { return c.match(reelURL(r)); }).then(function (res) {
    if (!res) return;
    return res.blob().then(function (b) {
      if (v.__obj) { try { URL.revokeObjectURL(v.__obj); } catch (e) {} }
      v.__obj = URL.createObjectURL(b);
      v.src = v.__obj;
      v.muted = !!REELS.muted;
      var p = v.play(); if (p && p.catch) p.catch(function () {});
      card.classList.add('playing');
      reelPauseOthers(card);
    });
  }).catch(function () {});
  return true;
}
function reelLike(id, btn) {
  if (isExtId(id)) { extAct(id, 'like', btn); return; }
  var r = reelById(id); if (!r) return;
  var act = r.liked ? 'unlike' : 'like';
  if (btn) btn.classList.toggle('on', !r.liked);
  api('/api/reel-act', { id: id, act: act }).then(function (res) {
    if (!res.ok) {
      if (btn) btn.classList.toggle('on', r.liked);
      toast((res.d && res.d.message) || t('common.error'));
      return;
    }
    r.liked = !!res.d.counts.liked;
    r.likes = res.d.counts.likes;
    if (btn) {
      btn.classList.toggle('on', r.liked);
      var b = btn.querySelector('b'); if (b) b.textContent = reelNum(r.likes);
    }
  });
}
function reelDelete(id) {
  var ar = LANG === 'ar';
  var h = sheetHead(ar ? 'حذف الريل' : 'Delete reel') + '<div class="sbody"><p class="note">' +
    E(ar ? 'سيُحذف الريل وتعليقاته نهائيًا.' : 'The reel and its comments will be removed.') + '</p>' +
    '<button class="btn" id="rdYes">' + E(ar ? 'حذف' : 'Delete') + '</button></div>';
  openSheet(h); bindSheetClose();
  $('rdYes').onclick = function () {
    api('/api/reel-act', { id: id, act: 'delete' }).then(function (r) {
      if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
      closeSheet();
      toast(ar ? 'تم حذف الريل' : 'Reel deleted');
      REELS.list = REELS.list.filter(function (x) { return x.id !== id; });
      paintReels();
    });
  };
}
function openReelComments(id) {
  if (isExtId(id)) { extAct(id, 'cm'); return; }
  var ar = LANG === 'ar';
  var REPLY = { cid: 0, name: '' };
  var h = sheetHead(ar ? 'التعليقات' : 'Comments') +
    '<div class="sbody"><div class="rcList" id="rcList"><div class="rcEmpty">' + E(ar ? 'جارٍ التحميل…' : 'Loading…') + '</div></div>' +
    '<div class="rcRepBar" id="rcRepBar" style="display:none"><span>' + E(ar ? 'ترد على' : 'Replying to') + ' <b id="rcRepName"></b></span>' +
    '<button class="rcRepX" id="rcRepX" aria-label="' + E(ar ? 'إلغاء' : 'Cancel') + '">' + IC.close(14) + '</button></div>' +
    '<div class="rcIn"><input id="rcInput" maxlength="200" placeholder="' + E(ar ? 'أضف تعليقًا' : 'Add a comment') + '">' +
    '<button id="rcSend" aria-label="' + E(ar ? 'إرسال' : 'Send') + '">' + IC.send(18) + '</button></div></div>';
  openSheet(h); bindSheetClose();

  var item = function (c, kid) {
    var heart = '<button class="rcH' + (c.liked ? ' on' : '') + '" data-clike="' + c.id + '">' + IC.heart(13) +
      '<b>' + (c.likes ? reelNum(c.likes) : '') + '</b></button>';
    var rep = kid ? '' : '<button class="rcRep" data-creply="' + c.id + '" data-cname="' + E(c.name) + '">' + E(ar ? 'رد' : 'Reply') + '</button>';
    return '<div class="rcIt' + (kid ? ' kid' : '') + '">' + avHTML(c.name, c.username, c.avatar_id, 'xs') +
      '<div class="rcB"><b>' + E(c.name) + '</b><span>' + E(c.body) + '</span><div class="rcActs">' + rep + heart + '</div></div></div>';
  };

  var paint = function (list) {
    var box = $('rcList'); if (!box) return;
    if (!list.length) { box.innerHTML = '<div class="rcEmpty">' + E(ar ? 'لا توجد تعليقات. كن أول من يعلّق.' : 'No comments yet. Be the first.') + '</div>'; return; }
    var tops = [], kids = {}, i;
    for (i = 0; i < list.length; i++) {
      var c = list[i];
      if (c.parent_id) { if (!kids[c.parent_id]) kids[c.parent_id] = []; kids[c.parent_id].push(c); }
      else tops.push(c);
    }
    var known = {};
    for (i = 0; i < tops.length; i++) known[tops[i].id] = 1;
    for (i = 0; i < list.length; i++) if (list[i].parent_id && !known[list[i].parent_id]) { tops.push(list[i]); known[list[i].id] = 1; }
    var hh = '';
    for (i = 0; i < tops.length; i++) {
      hh += item(tops[i], false);
      var ks = kids[tops[i].id] || [];
      for (var k = 0; k < ks.length; k++) hh += item(ks[k], true);
    }
    box.innerHTML = hh;
    var hs = box.querySelectorAll('[data-clike]');
    for (i = 0; i < hs.length; i++) hs[i].onclick = function () {
      var cid = Number(this.getAttribute('data-clike'));
      var btn = this, was = btn.classList.contains('on');
      api('/api/reel-act', { id: id, act: was ? 'cunlike' : 'clike', cid: cid }).then(function (r) {
        if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
        btn.classList.toggle('on', !!r.d.liked);
        var b = btn.querySelector('b'); if (b) b.textContent = r.d.likes ? reelNum(r.d.likes) : '';
      });
    };
    var rs = box.querySelectorAll('[data-creply]');
    for (i = 0; i < rs.length; i++) rs[i].onclick = function () {
      REPLY.cid = Number(this.getAttribute('data-creply'));
      REPLY.name = this.getAttribute('data-cname') || '';
      var bar = $('rcRepBar'), nm = $('rcRepName');
      if (bar) bar.style.display = 'flex';
      if (nm) nm.textContent = REPLY.name;
      var inp = $('rcInput'); if (inp) inp.focus();
    };
    box.scrollTop = box.scrollHeight;
  };

  var reload = function () {
    api('/api/reel-act?id=' + id).then(function (r) { if (r.ok) paint(r.d.comments || []); });
  };
  reload();

  if ($('rcRepX')) $('rcRepX').onclick = function () {
    REPLY.cid = 0; REPLY.name = '';
    var bar = $('rcRepBar'); if (bar) bar.style.display = 'none';
  };

  var send = function () {
    var inp = $('rcInput'); if (!inp) return;
    var txt = (inp.value || '').trim(); if (!txt) return;
    inp.value = '';
    var payload = { id: id, act: 'comment', body: txt };
    if (REPLY.cid) payload.parent = REPLY.cid;
    api('/api/reel-act', payload).then(function (r) {
      if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
      REPLY.cid = 0; REPLY.name = '';
      var bar = $('rcRepBar'); if (bar) bar.style.display = 'none';
      var rl = reelById(id);
      if (rl && r.d.counts) {
        rl.comments = r.d.counts.comments;
        var cb = document.querySelector('[data-cm="' + id + '"] b');
        if (cb) cb.textContent = reelNum(rl.comments);
      }
      reload();
    });
  };
  $('rcSend').onclick = send;
  $('rcInput').onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); send(); } };
}
function reelShareCount(id) {
  api('/api/reel-act', { id: id, act: 'share' }).then(function (res) {
    if (res.ok && res.d && res.d.counts) reelCount(id, 'shares', res.d.counts.shares);
  }).catch(function () {});
}
function openReelShare(id) {
  if (isExtId(id)) { var xr = reelById(id); if (xr) { var xu = xr.ext_src; if (xu.charAt(0) === '/') xu = location.origin + xu; copyText(xu); toast(LANG === 'ar' ? 'اتنسخ رابط المقطع' : 'Clip link copied'); } return; }
  var ar = LANG === 'ar';
  var link = 'https://lammah-app.pages.dev/?reel=' + id;
  var h = sheetHead(ar ? 'مشاركة الريل' : 'Share reel') + '<div class="sbody">' +
    '<button class="rowbtn" id="rsCopy">' + IC.link(19) + '<span>' + E(ar ? 'نسخ الرابط' : 'Copy link') + '</span></button>';
  if (CHATS.length) {
    h += '<div class="rShareLbl">' + E(ar ? 'إرسال إلى محادثة' : 'Send to a chat') + '</div><div class="rShareList">';
    for (var i = 0; i < Math.min(CHATS.length, 8); i++) {
      var c = CHATS[i];
      if (!c || !c.username) continue;
      h += '<button class="rShareIt" data-send="' + c.id + '">' + avHTML(c.name, c.username, c.avatar_id, 'xs') + '<span>' + E(c.name) + '</span></button>';
    }
    h += '</div>';
  }
  h += '</div>';
  openSheet(h); bindSheetClose();
  $('rsCopy').onclick = function () {
    var done = function () { toast(ar ? 'تم نسخ الرابط' : 'Link copied'); };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(done, done);
      else done();
    } catch (e) { done(); }
  };
  var its = document.querySelectorAll('#sheet [data-send]');
  for (var j = 0; j < its.length; j++) {
    its[j].onclick = function () {
      var cid = Number(this.getAttribute('data-send'));
      api('/api/chat', { id: cid, body: (ar ? 'شاهد هذا الريل: ' : 'Watch this reel: ') + link }).then(function (r) {
        if (!r.ok) { toast((r.d && r.d.message) || t('common.error')); return; }
        closeSheet();
        toast(ar ? 'تم إرسال الريل' : 'Reel sent');
        reelShareCount(id);
      });
    };
  }
}
/* ضغط الفيديو قبل الرفع حتى يبقى الحجم صغيرًا */
function compressVideo(file, cb) {
  var url = null;
  try { url = URL.createObjectURL(file); } catch (e) { cb(null); return; }
  var v = document.createElement('video');
  /* The element must be in the document, otherwise captureStream() produces no frames. */
  v.style.cssText = 'position:fixed;left:-9999px;top:0;width:2px;height:2px;opacity:0;pointer-events:none';
  v.setAttribute('playsinline', '');
  v.playsInline = true;
  document.body.appendChild(v);
  v.src = url;
  var ac = null, dest = null;
  var done = false;
  var finish = function (out) {
    if (done) return; done = true;
    try { URL.revokeObjectURL(url); } catch (e) {}
    try { if (ac && ac.close) ac.close(); } catch (e) {}
    try { if (v.parentNode) v.parentNode.removeChild(v); } catch (e) {}
    cb(out);
  };
  setTimeout(function () { finish(null); }, 45000);
  v.onerror = function () { finish(null); };
  v.onloadedmetadata = function () {
    var dur = Math.min(isFinite(v.duration) ? v.duration : 10, 30);
    var vw = v.videoWidth || 720, vh = v.videoHeight || 1280;
    var w = Math.min(540, vw), h = Math.round(w * (vh / vw));
    if (h > 960) { h = 960; w = Math.round(960 * (vw / vh)); }
    var cv = document.createElement('canvas');
    cv.width = w; cv.height = h;
    var cx = cv.getContext('2d');
    var stream = null;
    try { stream = cv.captureStream ? cv.captureStream(30) : null; } catch (e) { stream = null; }
    if (!stream || typeof MediaRecorder === 'undefined') { finish(null); return; }
    /* Keep the original sound: route the element's audio into the recorded stream.
       Once a MediaElementSource exists the element no longer plays to the speakers,
       so the user hears nothing while we record. */
    var hasAudio = false;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        ac = new AC();
        var srcNode = ac.createMediaElementSource(v);
        dest = ac.createMediaStreamDestination();
        srcNode.connect(dest);
        if (ac.state === 'suspended' && ac.resume) { try { ac.resume(); } catch (e) {} }
        var at = dest.stream.getAudioTracks();
        if (at && at.length) { for (var ai = 0; ai < at.length; ai++) stream.addTrack(at[ai]); hasAudio = true; }
      }
    } catch (e) { hasAudio = false; }
    if (!hasAudio) {
      try {
        var es = v.captureStream ? v.captureStream() : null;
        var et = es ? es.getAudioTracks() : [];
        if (et && et.length) { for (var ei = 0; ei < et.length; ei++) stream.addTrack(et[ei]); hasAudio = true; }
      } catch (e) {}
    }
    var mime = '';
    try {
      if (MediaRecorder.isTypeSupported('video/webm;codecs=vp8,opus')) mime = 'video/webm;codecs=vp8,opus';
      else if (MediaRecorder.isTypeSupported('video/webm')) mime = 'video/webm';
      else if (MediaRecorder.isTypeSupported('video/mp4')) mime = 'video/mp4';
    } catch (e) { mime = ''; }
    if (!mime) { finish(null); return; }
    var rec = null;
    try {
      var ropts = { mimeType: mime, videoBitsPerSecond: 800000 };
      if (hasAudio) ropts.audioBitsPerSecond = 96000;
      rec = new MediaRecorder(stream, ropts);
    } catch (e) { try { rec = new MediaRecorder(stream, { mimeType: mime }); } catch (e2) { finish(null); return; } }
    var chunks = [];
    rec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
    rec.onstop = function () {
      try {
        var blob = new Blob(chunks, { type: mime.split(';')[0] });
        var fr = new FileReader();
        fr.onload = function () { finish({ data: fr.result, size: blob.size, audio: hasAudio }); };
        fr.onerror = function () { finish(null); };
        fr.readAsDataURL(blob);
      } catch (e) { finish(null); }
    };
    var t0 = Date.now();
    var p = v.play();
    var kick = function () {
      try { rec.start(200); } catch (e) { finish(null); return; }
      var tick = function () {
        if (v.ended || v.paused || (Date.now() - t0) > dur * 1000) {
          try { rec.stop(); } catch (e) {}
          try { v.pause(); } catch (e) {}
          return;
        }
        try { cx.drawImage(v, 0, 0, w, h); } catch (e) {}
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    if (p && p.then) p.then(kick, function () { finish(null); });
    else setTimeout(kick, 120);
  };
}
function reelPlusGo(kind) {
  var m = $('rPlusMenu'); if (m) m.hidden = true;
  var ar = LANG === 'ar';
  if (kind === 'post') {
    show('s-community');
    setTimeout(function () {
      var b = document.getElementById('chBody');
      if (b) { try { b.scrollIntoView({ block: 'center' }); b.focus(); } catch (e) {} }
    }, 320);
    return;
  }
  if (kind === 'idea') { show('s-idea'); try { renderIdea(); } catch (e) {} return; }
  if (kind === 'live') { openLive(); return; }
  if (kind === 'event') {
    if (!GROUPS || !GROUPS.length) { toast(ar ? 'المناسبات داخل المجموعات' : 'Events live inside groups'); show('s-community'); return; }
    var h = sheetHead(ar ? 'نشر مناسبة' : 'Post an event') + '<div class="sbody">';
    for (var i = 0; i < GROUPS.length; i++) {
      h += '<button class="mini gpick" data-g="' + E(GROUPS[i].id) + '" style="display:block;width:100%;text-align:start;margin:6px 0">' + E(GROUPS[i].name || '') + '</button>';
    }
    h += '</div>';
    openSheet(h); bindSheetClose();
    var gb = $('sheet').querySelectorAll('.gpick');
    for (var j = 0; j < gb.length; j++) {
      gb[j].onclick = function () {
        var gid = this.getAttribute('data-g');
        closeSheet();
        setTimeout(function () {
          try { openGroup(gid); } catch (e) {}
          setTimeout(function () { try { openGroupEvents(); } catch (e) {} }, 620);
        }, 220);
      };
    }
  }
}
function openReelPost() {
  var ar = LANG === 'ar';
  var h = sheetHead(ar ? 'ريل جديد' : 'New reel') + '<div class="sbody">' +
    '<button class="rPick" id="rPick"><b>' + E(ar ? 'اختر فيديو من الجهاز' : 'Choose a video') + '</b><span>' +
      E(ar ? 'مقطع عمودي قصير، ويُضغط تلقائيًا قبل الرفع.' : 'A short vertical clip. It is compressed before upload.') + '</span></button>' +
    '<input type="file" id="reelFile" accept="video/*" hidden>' +
    '<video id="rPrev" class="rPrev" playsinline muted controls hidden></video>' +
    '<textarea id="rCap" class="rCapIn" maxlength="300" placeholder="' + E(ar ? 'اكتب وصفًا' : 'Write a caption') + '"></textarea>' +
    '<label class="rSrcLbl" for="rSrc">' + E(ar ? 'مصدر الفيديو' : 'Video source') + '</label>' +
    '<select id="rSrc" class="rSrcSel">' +
      '<option value="app">' + E(ar ? 'هذا التطبيق' : 'This app') + '</option>' +
      '<option value="tiktok">' + E(ar ? 'تيك توك' : 'TikTok') + '</option>' +
      '<option value="facebook">' + E(ar ? 'فيسبوك' : 'Facebook') + '</option>' +
      '<option value="instagram">' + E(ar ? 'إنستغرام' : 'Instagram') + '</option>' +
    '</select>' +
    '<button class="btn" id="rPub">' + E(ar ? 'نشر الريل' : 'Post reel') + '</button>' +
    '<div class="note" id="rNote"></div></div>';
  openSheet(h); bindSheetClose();
  var ready = null, busy = false;
  var note = function (s) { var n = $('rNote'); if (n) n.textContent = s; };
  $('rPick').onclick = function () { $('reelFile').click(); };
  $('reelFile').onchange = function (e) {
    var f = e.target.files && e.target.files[0];
    if (!f) return;
    ready = null;
    note(ar ? 'جارٍ تجهيز الفيديو…' : 'Preparing the video…');
    var use = function (data, size) {
      ready = { data: data };
      note(ar ? 'الفيديو جاهز (' + Math.round(size / 1024) + ' كيلوبايت)' : 'Ready (' + Math.round(size / 1024) + ' KB)');
      var pv = $('rPrev');
      if (pv) { pv.hidden = false; pv.src = data; }
    };
    var fr = new FileReader();
    fr.onload = function () {
      var data = String(fr.result || '');
      var size = Math.round(data.length * 0.75);
      if (size <= REELS.maxBytes) { use(data, size); return; }
      note(ar ? 'جارٍ ضغط الفيديو…' : 'Compressing…');
      compressVideo(f, function (out) {
        if (!out || !out.data) {
          note(ar ? 'تعذر ضغط هذا الفيديو. اختر مقطعًا أقصر من 15 ثانية.' : 'Could not compress this video. Pick a clip under 15 seconds.');
          return;
        }
        var sz = Math.round(out.data.length * 0.75);
        if (sz > REELS.maxBytes) {
          note(ar ? 'ما زال الفيديو كبيرًا. اختر مقطعًا أقصر.' : 'Still too large. Pick a shorter clip.');
          return;
        }
        use(out.data, sz);
      });
    };
    fr.onerror = function () { note(ar ? 'تعذر قراءة الملف.' : 'Could not read the file.'); };
    fr.readAsDataURL(f);
  };
  $('rPub').onclick = function () {
    if (busy) return;
    if (!ready) { note(ar ? 'اختر فيديو أولًا.' : 'Choose a video first.'); return; }
    busy = true;
    note(ar ? 'جارٍ النشر…' : 'Posting…');
    var btn = $('rPub'); if (btn) btn.disabled = true;
    api('/api/reels', { video: ready.data, caption: ($('rCap').value || '').trim(), src: $('rSrc').value }).then(function (r) {
      busy = false;
      if (btn) btn.disabled = false;
      if (!r.ok) { note((r.d && r.d.message) || t('common.error')); return; }
      closeSheet();
      toast(ar ? 'تم نشر الريل' : 'Reel posted');
      REELS.loaded = false;
      loadReels();
    });
  };
}


/* deep link: ?reel=ID opens that reel */
setTimeout(function () {
  try {
    var rp = new URLSearchParams(location.search).get('reel');
    var id = Number(rp || 0);
    if (!id) return;
    openReelById(id);
  } catch (e) {}
}, 1400);

/* older messages load when the thread is scrolled to the top */

/* ---------- بث مباشر ---------- */
var LIVE = { room: null, pc: {}, local: null, timer: 0, poll: 0, seen: {}, isHost: false, busy: false };
function lv(el) { return document.getElementById(el); }
function lvCount(n) {
  var e = lv('lvCount'); if (!e) return;
  e.textContent = n === 0 ? 'لا مشاهدين' : (n === 1 ? 'مشاهد واحد' : (n === 2 ? 'مشاهدان' : fmtShort(n) + ' مشاهد'));
}
function lvRenderChat(list) {
  var box = lv('lvChat'); if (!box) return;
  var h = '';
  for (var i = 0; i < (list || []).length; i++) {
    var c = list[i];
    h += '<div class="lvc' + (c.user_id === ME.id ? ' me' : '') + '"><b>' + E(c.name) + '</b><span>' + E(c.body) + '</span></div>';
  }
  box.innerHTML = h || '<div class="lvhint">لا تعليقات بعد. أول تعليق بيظهر هنا فورًا.</div>';
  box.scrollTop = box.scrollHeight;
}
function lvSetLive(on, host) {
  var dot = lv('lvDot'), idle = lv('lvIdle'), end = lv('lvEnd');
  if (dot) dot.style.display = on ? '' : 'none';
  if (idle) idle.style.display = on ? 'none' : '';
  if (end) end.style.display = (on && host) ? '' : 'none';
}
function openLive() {
  show('s-live', true);
  setTimeout(function () { if (CURSCREEN !== 's-live') show('s-live', true); }, 260);
  lv('lvName').textContent = 'بث مباشر';
  lv('lvSub').textContent = 'لحظي بينك وبين متابعيك';
  lvRefresh(true);
}
function lvRefresh(first) {
  api('/api/live').then(function (r) {
    if (!r.ok || !r.d) return;
    var room = r.d.room;
    LIVE.room = room;
    lvRenderChat(r.d.chat || []);
    if (!room) {
      LIVE.isHost = false;
      lvSetLive(false, false);
      lv('lvName').textContent = 'بث مباشر';
      lvCount(0);
      return;
    }
    lvSetLive(true, room.mine);
    lv('lvName').textContent = room.host.name;
    lv('lvSub').textContent = room.title || 'بث مباشر';
    lvCount(room.viewers);
    LIVE.isHost = !!room.mine;
    if (room.mine && !LIVE.local) lvStartHost(false);
    else if (!room.mine) lvJoinViewer(first);
  });
}
function lvStartHost(createRoom) {
  var go = function () {
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: AUDIO_CONSTRAINTS }).then(function (st) {
      LIVE.local = st;
      var v = lv('lvVideo');
      v.muted = true; v.srcObject = st; v.style.transform = 'scaleX(-1)';
      var p = v.play(); if (p && p.catch) p.catch(function () {});
      lvSetLive(true, true);
      lvLoop();
      toast('البث بدأ. شارك التطبيق مع متابعيك.');
    }).catch(function () {
      toast('يلزم إذن الكاميرا والميكروفون لبدء البث');
    });
  };
  var startRoom = function () {
    api('/api/live', { action: 'start', title: 'بث مباشر' }).then(function (r) {
      if (!r.ok) { toast((r.d && r.d.message) || 'تعذّر بدء البث'); return; }
      go();
    });
  };
  if (createRoom) startRoom(); else go();
}
function lvJoinViewer(first) {
  if (LIVE.joined) return;
  LIVE.joined = true;
  api('/api/live', { action: 'join' }).then(function () {
    if (!LIVE.poll) LIVE.poll = setInterval(lvPollSignals, 2000);
    if (!LIVE.timer) LIVE.timer = setInterval(lvBeat, 5000);
  });
}
function lvBeat() {
  if (!LIVE.room) return;
  api('/api/live', { action: 'beat' }).then(function (r) {
    if (!r.ok) return;
    lvCount(r.d.viewers || 0);
    if (LIVE.isHost) lvConnectNew(r.d.people || []);
  });
}
function lvLoop() {
  if (LIVE.timer) clearInterval(LIVE.timer);
  LIVE.timer = setInterval(lvBeat, 5000);
  lvBeat();
  if (!LIVE.poll) LIVE.poll = setInterval(lvPollSignals, 2000);
}
function lvPeer(id) {
  if (LIVE.pc[id]) return LIVE.pc[id];
  var pc = new RTCPeerConnection({ iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] });
  LIVE.pc[id] = pc;
  pc.onicecandidate = function (e) {
    if (e.candidate) api('/api/live', { action: 'signal', to: id, kind: 'ice', payload: JSON.stringify(e.candidate) });
  };
  pc.ontrack = function (e) {
    var v = lv('lvVideo');
    if (v && !LIVE.isHost) { v.srcObject = e.streams[0]; v.muted = false; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  };
  pc.onconnectionstatechange = function () {
    if (pc.connectionState === 'failed' || pc.connectionState === 'closed') { try { pc.close(); } catch (e) {} delete LIVE.pc[id]; }
  };
  return pc;
}
function lvConnectNew(people) {
  if (!LIVE.local) return;
  for (var i = 0; i < people.length; i++) {
    var pid = people[i];
    if (pid === ME.id) continue;
    if (LIVE.pc[pid]) continue;
    var pc = lvPeer(pid);
    LIVE.local.getTracks().forEach(function (t) { try { pc.addTrack(t, LIVE.local); } catch (e) {} });
    pc.createOffer().then(function (o) { return pc.setLocalDescription(o); }).then(function () {
      api('/api/live', { action: 'signal', to: pid, kind: 'offer', payload: JSON.stringify(pc.localDescription) });
    }).catch(function () {});
  }
}
function lvPollSignals() {
  if (!LIVE.room) return;
  api('/api/live', { action: 'signals' }).then(function (r) {
    if (!r.ok) return;
    var list = r.d.signals || [];
    list.forEach(function (s) {
      var pc = lvPeer(s.from_id);
      var data; try { data = JSON.parse(s.payload); } catch (e) { return; }
      if (s.kind === 'offer') {
        pc.setRemoteDescription(new RTCSessionDescription(data)).then(function () { return pc.createAnswer(); })
          .then(function (a) { return pc.setLocalDescription(a); })
          .then(function () { api('/api/live', { action: 'signal', to: s.from_id, kind: 'answer', payload: JSON.stringify(pc.localDescription) }); })
          .catch(function () {});
      } else if (s.kind === 'answer') {
        if (!pc.currentRemoteDescription) pc.setRemoteDescription(new RTCSessionDescription(data)).catch(function () {});
      } else if (s.kind === 'ice') {
        try { pc.addIceCandidate(new RTCIceCandidate(data)).catch(function () {}); } catch (e) {}
      }
    });
  });
}
function lvStopAll() {
  if (LIVE.timer) { clearInterval(LIVE.timer); LIVE.timer = 0; }
  if (LIVE.poll) { clearInterval(LIVE.poll); LIVE.poll = 0; }
  Object.keys(LIVE.pc).forEach(function (k) { try { LIVE.pc[k].close(); } catch (e) {} });
  LIVE.pc = {};
  if (LIVE.local) { LIVE.local.getTracks().forEach(function (t) { try { t.stop(); } catch (e) {} }); LIVE.local = null; }
  var v = lv('lvVideo'); if (v) v.srcObject = null;
  LIVE.joined = false;
}
function lvEnd() {
  api('/api/live', { action: 'end' }).then(function () {
    lvStopAll(); LIVE.room = null; lvSetLive(false, false); lvCount(0); toast('انتهى البث');
  });
}
function lvSend() {
  var inp = lv('lvMsg'); if (!inp) return;
  var body = (inp.value || '').trim(); if (!body) return;
  inp.value = '';
  api('/api/live', { action: 'chat', body: body }).then(function (r) {
    if (!r.ok) { toast((r.d && r.d.message) || 'تعذّر الإرسال'); return; }
    lvRefresh();
  });
}


/* ---------- مكالمات جماعية ---------- */
var GC = { room: null, chat: 0, pc: {}, local: null, timer: 0, poll: 0, muted: false, cam: false, kind: 'audio', tiles: {}, inCall: false };
function gcEl(id) { return document.getElementById(id); }
function gcName(id) {
  var p = GC.people || [];
  for (var i = 0; i < p.length; i++) if (p[i].user_id === id) return p[i].name;
  return '';
}
function gcSetSub(t) { var e = gcEl('gcSub'); if (e) e.textContent = t; }
var VROOM = { timer: null };
function arDigits(n) {
  var m = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  return String(n).replace(/[0-9]/g, function (d) { return m[+d]; });
}
function vroomStop() {
  if (VROOM.timer) { clearInterval(VROOM.timer); VROOM.timer = null; }
  var b = $('vroomBar'); if (b) { b.classList.add('hidden'); b.innerHTML = ''; }
}
function vroomPaint(room, list) {
  var b = $('vroomBar'); if (!b) return;
  if (!room || !list || !list.length) { b.classList.add('hidden'); b.innerHTML = ''; return; }
  var ar = LANG === 'ar', inside = false, avs = '', i;
  for (i = 0; i < list.length && i < 3; i++) {
    if (list[i].user_id === (ME && ME.id)) inside = true;
    avs += avHTML(list[i].name, list[i].username, list[i].avatar_id, 'xs');
  }
  var cnt = ar ? (list.length === 1 ? 'شخص بالداخل' : arDigits(list.length) + ' أشخاص بالداخل')
               : (list.length === 1 ? '1 inside' : list.length + ' inside');
  b.innerHTML = '<span class="vdot"></span><span class="vtxt"><b>' + E(ar ? 'غرفة صوت' : 'Voice room') + '</b><i>' + E(cnt) + '</i></span>' +
    '<span class="vavs">' + avs + '</span>' +
    (inside ? '<span class="vin">' + E(ar ? 'أنت بالداخل' : 'You are in') + '</span>'
            : '<button class="vjoin">' + E(ar ? 'انضم' : 'Join') + '</button>');
  b.classList.remove('hidden');
  var j = b.querySelector('.vjoin');
  if (j) j.onclick = function () { gcJoinRoom(CUR.id, room.kind); };
}
function vroomPoll() {
  if (!CUR || CUR.type !== 'group' || CURSCREEN !== 's-thread') return;
  var myId = CUR.id;
  api('/api/gcall?chat_id=' + myId).then(function (r) {
    if (!r.ok || !CUR || CUR.type !== 'group' || CUR.id !== myId || CURSCREEN !== 's-thread') return;
    vroomPaint(r.d.room, r.d.people || []);
  });
}
function vroomStart() { vroomStop(); VROOM.timer = setInterval(vroomPoll, 8000); vroomPoll(); }
function gcJoinRoom(chatId, kind) {
  if (!chatId) return;
  GC.chat = chatId; GC.kind = kind === 'video' ? 'video' : 'audio';
  gcOpenScreen();
  gcJoin(false);
}
function gcStart(chatId, kind) {
  if (!chatId) return;
  GC.chat = chatId; GC.kind = kind === 'video' ? 'video' : 'audio';
  api('/api/gcall', { action: 'start', chat_id: chatId, kind: GC.kind }).then(function (r) {
    if (!r.ok) { toast((r.d && r.d.message) || 'تعذّر بدء المكالمة'); return; }
    GC.kind = r.d.kind || GC.kind;
    gcOpenScreen();
    gcJoin(true);
  });
}
function gcOpenScreen() {
  show('s-gcall', true);
  setTimeout(function () { if (CURSCREEN !== 's-gcall') show('s-gcall', true); }, 260);
  setTimeout(function () { if (CURSCREEN !== 's-gcall') show('s-gcall', true); }, 900);
  var n = gcEl('gcName');
  if (n) n.textContent = (CUR && CUR.data && CUR.data.group ? CUR.data.group.name : '') || 'مكالمة جماعية';
  gcEl('gcCam').style.display = GC.kind === 'video' ? '' : 'none';
  var grid = gcEl('gcGrid'); if (grid) grid.classList.add('circles');
  var dot = gcEl('gcDot'); if (dot) dot.classList.add('on');
}
function gcJoin(first) {
  var want = GC.kind === 'video' ? { audio: AUDIO_CONSTRAINTS, video: { facingMode: 'user' } } : { audio: AUDIO_CONSTRAINTS, video: false };
  var after = function (st) {
    GC.local = st;
    if (st) st.getAudioTracks().forEach(function (t) { t.enabled = !GC.muted; });
    GC.inCall = true;
    if (st) gcMeter(ME.id, st);
    api('/api/gcall', { action: 'join', chat_id: GC.chat }).then(function () {
      gcTile(ME.id, ME.name, true, !!GC.local && GC.kind === 'video');
      if (!GC.timer) GC.timer = setInterval(gcBeat, 4000);
      if (!GC.poll) GC.poll = setInterval(gcSignals, 2000);
      gcBeat();
    });
  };
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { after(null); return; }
  var done = false;
  var once = function (st) { if (done) return; done = true; after(st); };
  setTimeout(function () { if (!done) once(null); }, 2500);
  navigator.mediaDevices.getUserMedia(want).then(once).catch(function () {
    toast('محتاج إذن الميكروفون' + (GC.kind === 'video' ? ' والكاميرا' : '') + ' عشان تنضم للمكالمة');
    once(null);
  });
}
var GCA = { ctx: null, an: {}, raf: 0 };
function gcAudioCtx() {
  if (!GCA.ctx) { try { GCA.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { GCA.ctx = null; } }
  return GCA.ctx;
}
function gcMeter(id, stream) {
  var ctx = gcAudioCtx(); if (!ctx || !stream) return;
  try {
    var src = ctx.createMediaStreamSource(stream);
    var an = ctx.createAnalyser(); an.fftSize = 512; src.connect(an);
    GCA.an[id] = an;
    if (!GCA.raf) GCA.raf = setInterval(gcMeterTick, 220);
  } catch (e) {}
}
function gcMeterTick() {
  var ids = Object.keys(GCA.an); if (!ids.length) { clearInterval(GCA.raf); GCA.raf = 0; return; }
  ids.forEach(function (id) {
    var an = GCA.an[id], buf = new Uint8Array(an.fftSize);
    an.getByteTimeDomainData(buf);
    var sum = 0;
    for (var i = 0; i < buf.length; i++) { var v = (buf[i] - 128) / 128; sum += v * v; }
    var rms = Math.sqrt(sum / buf.length);
    var t = GC.tiles[id]; if (!t) return;
    t.el.classList.toggle('talk', rms > 0.04);
  });
}
function gcTile(id, name, mine, hasVideo) {
  var grid = gcEl('gcGrid'); if (!grid) return null;
  var t = GC.tiles[id];
  if (t) return t;
  var d = document.createElement('div');
  d.className = 'gcTile' + (mine ? ' mine' : '');
  d.setAttribute('data-gt', id);
  d.innerHTML = '<div class="gcCirc"><div class="gcAv"><b>' + E((name || '?').slice(0, 1)) + '</b></div>' +
    '<video playsinline autoplay' + (mine ? ' muted' : '') + '></video></div>' +
    '<span class="gcNm">' + E(name || '') + '</span><span class="gcMu" style="display:none">مكتوم</span>';
  grid.appendChild(d);
  var audio = null;
  if (!mine) { audio = document.createElement('audio'); audio.autoplay = true; d.appendChild(audio); }
  var obj = { el: d, video: d.querySelector('video'), audio: audio, hasVideo: !!hasVideo };
  GC.tiles[id] = obj;
  if (mine && GC.local) { obj.video.srcObject = GC.local; obj.video.style.transform = 'scaleX(-1)'; obj.hasVideo = GC.kind === 'video' && GC.local.getVideoTracks().length > 0; }
  obj.video.style.display = obj.hasVideo ? '' : 'none';
  d.classList.toggle('noVid', !obj.hasVideo);
  return obj;
}
function gcBeat() {
  if (!GC.chat) return;
  api('/api/gcall', { action: 'beat', chat_id: GC.chat }).then(function (r) {
    if (!r.ok) { gcTeardown(); return; }
    GC.people = r.d.people || [];
    gcRenderPeople();
  });
}
function gcRenderPeople() {
  var list = GC.people || [];
  gcSetSub(list.length <= 1 ? 'أنت في الغرفة. مستنيين حد ينضم.' : (arDigits(list.length) + ' في الغرفة'));
  var seen = {};
  for (var i = 0; i < list.length; i++) {
    var p = list[i];
    seen[p.user_id] = 1;
    var t = gcTile(p.user_id, p.name, p.user_id === ME.id, false);
    if (!t) continue;
    var mu = t.el.querySelector('.gcMu');
    if (mu) mu.style.display = p.muted ? '' : 'none';
    if (p.user_id !== ME.id && !GC.pc[p.user_id] && GC.local) gcOffer(p.user_id);
  }
  Object.keys(GC.tiles).forEach(function (k) {
    if (seen[k]) return;
    try { GC.tiles[k].el.remove(); } catch (e) {}
    if (GC.pc[k]) { try { GC.pc[k].close(); } catch (e) {} delete GC.pc[k]; }
    delete GC.tiles[k];
  });
}
function gcPeer(id) {
  if (GC.pc[id]) return GC.pc[id];
  var pc = new RTCPeerConnection({ iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] });
  GC.pc[id] = pc;
  pc.onicecandidate = function (e) {
    if (e.candidate) api('/api/gcall', { action: 'signal', chat_id: GC.chat, to: id, kind: 'ice', payload: JSON.stringify(e.candidate) });
  };
  pc.ontrack = function (e) {
    var t = gcTile(id, gcName(id), false, e.track.kind === 'video');
    if (!t) return;
    var stream = e.streams[0];
    if (e.track.kind === 'video') {
      t.video.srcObject = stream; t.video.style.display = ''; t.el.classList.remove('noVid');
      var p = t.video.play(); if (p && p.catch) p.catch(function () {});
    } else if (t.audio) {
      t.audio.srcObject = stream;
      gcMeter(id, stream);
      var ap = t.audio.play(); if (ap && ap.catch) ap.catch(function () {});
    }
  };
  pc.onconnectionstatechange = function () {
    if (pc.connectionState === 'failed' || pc.connectionState === 'closed') { try { pc.close(); } catch (e) {} delete GC.pc[id]; }
  };
  return pc;
}
function gcOffer(id) {
  var pc = gcPeer(id);
  if (pc.__offered) return;
  pc.__offered = 1;
  if (GC.local) GC.local.getTracks().forEach(function (t) { try { pc.addTrack(t, GC.local); } catch (e) {} });
  else { try { pc.addTransceiver('audio', { direction: 'recvonly' }); } catch (e) {} }
  pc.createOffer().then(function (o) { return pc.setLocalDescription(o); }).then(function () {
    api('/api/gcall', { action: 'signal', chat_id: GC.chat, to: id, kind: 'offer', payload: JSON.stringify(pc.localDescription) });
  }).catch(function () {});
}
function gcSignals() {
  if (!GC.chat || !GC.inCall) return;
  api('/api/gcall', { action: 'signals', chat_id: GC.chat }).then(function (r) {
    if (!r.ok) return;
    (r.d.signals || []).forEach(function (s) {
      var pc = gcPeer(s.from_id);
      var data; try { data = JSON.parse(s.payload); } catch (e) { return; }
      if (s.kind === 'offer') {
        pc.setRemoteDescription(new RTCSessionDescription(data)).then(function () { return pc.createAnswer(); })
          .then(function (a) { return pc.setLocalDescription(a); })
          .then(function () { api('/api/gcall', { action: 'signal', chat_id: GC.chat, to: s.from_id, kind: 'answer', payload: JSON.stringify(pc.localDescription) }); })
          .catch(function () {});
      } else if (s.kind === 'answer') {
        if (!pc.currentRemoteDescription) pc.setRemoteDescription(new RTCSessionDescription(data)).catch(function () {});
      } else if (s.kind === 'ice') {
        try { pc.addIceCandidate(new RTCIceCandidate(data)).catch(function () {}); } catch (e) {}
      }
    });
  });
}
function gcTeardown() {
  var dot0 = gcEl('gcDot'); if (dot0) dot0.classList.remove('on');
  if (GC.timer) { clearInterval(GC.timer); GC.timer = 0; }
  if (GC.poll) { clearInterval(GC.poll); GC.poll = 0; }
  Object.keys(GC.pc).forEach(function (k) { try { GC.pc[k].close(); } catch (e) {} });
  GC.pc = {};
  if (GC.local) { GC.local.getTracks().forEach(function (t) { try { t.stop(); } catch (e) {} }); GC.local = null; }
  Object.keys(GC.tiles).forEach(function (k) { try { GC.tiles[k].el.remove(); } catch (e) {} });
  GC.tiles = {};
  GCA.an = {};
  if (GCA.raf) { clearInterval(GCA.raf); GCA.raf = 0; }
  GC.inCall = false;
}
function gcLeave() {
  var chat = GC.chat;
  api('/api/gcall', { action: 'end', chat_id: chat }).then(function (r) {
    gcTeardown();
    show('s-thread');
    if (r.d && r.d.ended) toast('انتهت المكالمة');
    else toast('خرجت من المكالمة');
  });
}
function gcToggleMute() {
  GC.muted = !GC.muted;
  if (GC.local) GC.local.getAudioTracks().forEach(function (t) { t.enabled = !GC.muted; });
  var b = gcEl('gcMute'); if (b) { b.classList.toggle('on', GC.muted); b.querySelector('span').textContent = GC.muted ? 'إلغاء الكتم' : 'كتم'; }
  api('/api/gcall', { action: 'state', chat_id: GC.chat, muted: GC.muted, cam: GC.cam });
}
function gcToggleCam() {
  GC.cam = !GC.cam;
  if (GC.local) GC.local.getVideoTracks().forEach(function (t) { t.enabled = GC.cam; });
  var b = gcEl('gcCam'); if (b) b.classList.toggle('on', !GC.cam);
  var mine = GC.tiles[ME.id];
  if (mine) { mine.video.style.display = GC.cam ? '' : 'none'; mine.el.classList.toggle('noVid', !GC.cam); }
  api('/api/gcall', { action: 'state', chat_id: GC.chat, muted: GC.muted, cam: GC.cam });
}

/* تحويل الرسالة الصوتية لنص: النص بيتبعت مع الرسالة وقت التسجيل، وهنا بس بنكشفه أو نقول إنه مش متاح */
var VTR_OPEN = {};
function vtrQuotaUntil() { try { return Number(localStorage.getItem('vtrq') || 0); } catch (e) { return 0; } }
function vtrQuotaSet() {
  try {
    var d = new Date();
    var ms = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + 1);
    localStorage.setItem('vtrq', String(ms));
  } catch (e) {}
}
document.addEventListener('click', function (e) {
  var t = e.target, b = null;
  while (t && t !== document.body) {
    if (t.getAttribute && t.getAttribute('data-vtr')) { b = t; break; }
    t = t.parentNode;
  }
  if (!b) return;
  e.preventDefault(); e.stopPropagation();
  var id = Number(b.getAttribute('data-vtr'));
  var m = MSG_MAP[id];
  if (!m) return;
  if (m.vtr) { VTR_OPEN[id] = 1; appendMsgs([m], null); return; }
  if (m.sender_id !== (ME && ME.id)) {
    toast(LANG === 'ar' ? 'النص بيظهر لما صاحب الرسالة يحوّلها.' : 'The sender converts their own note.');
    return;
  }
  if (Date.now() < vtrQuotaUntil()) {
    toast(LANG === 'ar' ? 'خلص رصيد التحويل النهاردة. هيرجع بكرة.' : 'Daily conversion limit is used up. Back tomorrow.');
    return;
  }
  if (b.disabled) return;
  b.disabled = true;
  var old = b.textContent;
  b.textContent = LANG === 'ar' ? 'بيتحوّل…' : 'Converting…';
  api('/api/vtr', { id: id, group: !!(CUR && CUR.type === 'group') }).then(function (r) {
    b.disabled = false; b.textContent = old;
    var d = (r && r.d) || {};
    if (d.ok && d.text) { m.vtr = d.text; VTR_OPEN[id] = 1; appendMsgs([m], null); return; }
    if (d.code === 'quota') {
      vtrQuotaSet();
      toast(d.message || (LANG === 'ar' ? 'خلص رصيد التحويل النهاردة. هيرجع بكرة.' : 'Daily conversion limit is used up. Back tomorrow.'));
      return;
    }
    toast(d.message || (LANG === 'ar' ? 'لا أستطيع تحويل الرسالة الآن.' : 'Could not convert right now.'));
  });
}, true);

document.addEventListener('scroll', function (e) {
  var m = e.target;
  if (m && m.id === 'msgs' && m.scrollTop < 90) loadOlder();
}, true);
})();
try { bindToBottom(); } catch (e) {}
