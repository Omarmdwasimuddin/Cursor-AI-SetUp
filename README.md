## Cursor AI Setup — 

### ধাপ ১ — Download করো
👉 [cursor.com](https://cursor.com) এ যাও → **Download for Windows** বাটনে ক্লিক করো
![cursor.com](/public/Img/cursorai.png)

### ধাপ ২ — Install করো
- Download হওয়া `.exe` ফাইলে **double click** করো
- Install হয়ে অটোমেটিক খুলবে

### ধাপ ৩ — Account খোলো
- **Sign Up** করো Google বা GitHub দিয়ে
- Plan জিজ্ঞেস করলে **Free** সিলেক্ট করো

### ধাপ ৪ — VS Code settings import করো (Optional)
Cursor জিজ্ঞেস করবে —
> *"Import from VS Code?"*

আগে VS Code ব্যবহার করলে **Yes** দাও — সব extension, theme আসবে।

### ধাপ ৫ — Project খোলো
```
File → Open Folder → তোমার Next.js project ফোল্ডার সিলেক্ট করো
```
Folder ke tene cursor tools e daw
![](/public/Img/cursoraitools.png)

### ধাপ ৬ — AI Model সেট করো
```
Cursor Settings → Models → claude-3.5-sonnet সিলেক্ট করো
```
এটা সবচেয়ে ভালো কাজ করে।
![](/public/Img/settings.png)
![](/public/Img/model.png)

---

## Project-এ Cursor কীভাবে Use করবে

### 🔹 Ctrl+L — AI Chat
যেকোনো প্রশ্ন বা কাজ বলো:
```
@CLAUDE.md create a login API route with prisma
```

### 🔹 Ctrl+K — কোড লেখা/এডিট
কোনো ফাইলের ভেতরে কার্সর রেখে চাপো:
```
create a prisma query to get all users
```

### 🔹 Ctrl+I — পুরো Project জুড়ে কাজ
বড় কাজের জন্য, যেমন:
```
@CLAUDE.md add authentication to my project
```

### 💡 CLAUDE.md সবসময় mention করো
Cursor-এ কাজ করার সময় প্রতিটা prompt-এ `@CLAUDE.md` লিখলে AI তোমার project সম্পর্কে জেনে সঠিক কোড লিখবে:
```
@CLAUDE.md create a user registration API with prisma and postgresql
```