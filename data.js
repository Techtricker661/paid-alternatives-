const appData = [
    {
        id: 1,
        paidName: "Adobe Photoshop",
        category: "Design",
        os: ["Windows", "Web"],
        svgLogo: `<svg viewBox="0 0 256 250" width="24" height="24"><path d="M256 0v250H0V0h256z" fill="#001E36"/><path d="M52.3 162.3c0 14.5 10.1 23.3 26.2 23.3 8.3 0 14.8-1.9 19.3-4.5l-2.4-12c-4.3 2.1-9 3.5-14.7 3.5-8.5 0-14.1-4.8-14.1-13.3V92.2h28.1V80.3H66.6V49.1L52.3 54.2v26.1H32.4v11.9h19.9v70.1zm59.2 21.6c4.6 1.6 10.3 2.5 16.5 2.5 18.2 0 29.5-10.2 29.5-27.4 0-25.2-35.3-26.6-35.3-39.7 0-6.1 4.9-9.9 13.5-9.9 6.2 0 11.5 1.5 15.6 3.6l2.1-11.7c-4.2-1.6-9.7-2.7-16-2.7-17 0-29.2 9.5-29.2 26.5 0 25.1 35.3 26.8 35.3 40.2 0 7.8-5.8 11.1-14.7 11.1-7.4 0-13.8-1.9-18.7-4l-1.3 12z" fill="#31A8FF"/></svg>`,
        alternatives: [
            { name: "Photopea", desc: "A powerful web-based editor that's almost identical to Photoshop's layout and tools. Supports PSD, AI, and Sketch files.", link: "https://www.photopea.com/" },
            { name: "GIMP", desc: "The most respected open-source professional photo manipulator. Customizable, scriptable, and extremely powerful.", link: "https://www.gimp.org/" },
            { name: "Krita", desc: "Primarily for digital artists and illustrators, it offers professional-grade brush engines and layer management.", link: "https://krita.org/" }
        ]
    },
    {
        id: 2,
        paidName: "Adobe Premiere Pro",
        category: "Video",
        os: ["Windows", "MacOS"],
        svgLogo: `<svg viewBox="0 0 256 250" width="24" height="24"><path d="M256 0v250H0V0h256z" fill="#00005B"/><path d="M49 181.3V82h35.8c22.1 0 34.6 11.3 34.6 28.3 0 17-12.8 28.5-35.6 28.5H62.9v42.5H49zM62.9 127h21.1c11.9 0 21.4-5.3 21.4-16.7 0-8.9-6.3-16.5-20.1-16.5H62.9V127zm67.1 54.3V111.4h12.5v11.8c3.5-8.4 10.3-13.8 20.3-13.8 2.3 0 4.1.3 5.4.6l-1 12.1c-1.8-.4-3.6-.6-6.4-.6-9.3 0-16.1 6.8-18.3 17.6v42.2h-12.5z" fill="#E4AAFF"/></svg>`,
        alternatives: [
            { name: "DaVinci Resolve", desc: "Used by Hollywood studios for color grading. The free version is more powerful than most paid editors.", link: "https://www.blackmagicdesign.com/products/davinciresolve" },
            { name: "CapCut (Desktop)", desc: "Surprisingly versatile with a massive library of free effects, transitions, and AI-powered auto-captions.", link: "https://www.capcut.com/" },
            { name: "Shotcut", desc: "A free, open-source, cross-platform video editor that supports hundreds of audio and video formats.", link: "https://shotcut.org/" }
        ]
    },
    {
        id: 3,
        paidName: "Microsoft Word / Office",
        category: "Productivity",
        os: ["Windows", "Android", "Web"],
        svgLogo: `<svg viewBox="0 0 24 24" width="24" height="24"><path d="M16.172 11L10.828 5.657L12.243 4.243L20 12L12.243 19.757L10.828 18.343L16.172 13H4V11H16.172Z" fill="#2B579A"/></svg>`,
        alternatives: [
            { name: "LibreOffice", desc: "The ultimate offline suite. Fully compatible with .docx, .xlsx, and .pptx without needing a subscription.", link: "https://www.libreoffice.org/" },
            { name: "Google Workspace", desc: "The best for collaboration. Real-time editing for Docs, Sheets, and Slides in any browser.", link: "https://workspace.google.com/" },
            { name: "OnlyOffice", desc: "Has the highest compatibility with Microsoft formats and a very clean, modern interface.", link: "https://www.onlyoffice.com/" }
        ]
    },
    {
        id: 4,
        paidName: "Netflix / Streaming",
        category: "Entertainment",
        os: ["Android", "Windows", "Web"],
        svgLogo: `<svg viewBox="0 0 24 24" width="24" height="24"><path d="M6 2v20l6-4.5 10 4.5V2l-10 4.5L6 2z" fill="#E50914"/></svg>`,
        alternatives: [
            { name: "Stremio", desc: "Organize all your media in one place. Use community addons like Torrentio to stream almost any content for free.", link: "https://www.stremio.com/" },
            { name: "CloudStream", desc: "An Android-specific powerhouse. No ads, no tracking, just direct links to thousands of movies and shows.", link: "https://cloudstream.cf/" },
            { name: "LookMovie", desc: "A high-quality web-based streaming platform with a massive library and minimal ad intrusion.", link: "https://lookmovie2.to/" }
        ]
    },
    {
        id: 5,
        paidName: "Spotify / Apple Music",
        category: "Entertainment",
        os: ["Android", "Windows"],
        alternatives: [
            { name: "ViMusic", desc: "An Android app that streams any track from YouTube Music for free. No ads, supports background play and downloads.", link: "https://vimusic-apk.com/" },
            { name: "InnerTune", desc: "Open-source Android client for YouTube Music. Material You design and completely free.", link: "https://github.com/z-huang/InnerTune" },
            { name: "Spicetify", desc: "A tool for the Windows Spotify client that lets you theme it and add custom extensions to remove some limitations.", link: "https://spicetify.app/" }
        ]
    },
    {
        id: 6,
        paidName: "Adobe Lightroom",
        category: "Design",
        os: ["Windows", "Android"],
        alternatives: [
            { name: "Darktable", desc: "A virtual lighttable and darkroom for photographers. It manages your digital negatives in a database.", link: "https://www.darktable.org/" },
            { name: "Snapseed", desc: "Google's professional photo editor for Android. Includes healing, brush, structure, and HDR tools.", link: "https://play.google.com/store/apps/details?id=com.niksoftware.snapseed" },
            { name: "RawTherapee", desc: "Non-destructive RAW photo processing with advanced features for high-end digital photography.", link: "https://rawtherapee.com/" }
        ]
    },
    {
        id: 7,
        paidName: "YouTube Premium",
        category: "Entertainment",
        os: ["Android", "Windows"],
        alternatives: [
            { name: "ReVanced", desc: "The king of Android YouTube mods. Blocks all ads, enables background play, and restores 'Dislike' counts.", link: "https://revanced.app/" },
            { name: "FreeTube", desc: "A private YouTube client for Windows. Subscription-based without an account and no analytics.", link: "https://freetubeapp.io/" },
            { name: "NewPipe", desc: "Legendary open-source Android client. Lightweight, privacy-focused, and allows easy video downloads.", link: "https://newpipe.net/" }
        ]
    },
    {
        id: 8,
        paidName: "IDM (Internet Download Manager)",
        category: "Utility",
        os: ["Windows"],
        alternatives: [
            { name: "JDownloader 2", desc: "Completely free, open-source download management tool. It can download from almost any URL including YouTube.", link: "https://jdownloader.org/" },
            { name: "Free Download Manager", desc: "A modern, fast downloader that supports BitTorrent and offers seamless browser integration.", link: "https://www.freedownloadmanager.org/" },
            { name: "Motrix", desc: "A full-featured download manager that supports HTTP, FTP, BitTorrent, and Magnet links with a clean UI.", link: "https://motrix.app/" }
        ]
    },
    {
        id: 9,
        paidName: "WinRAR",
        category: "Utility",
        os: ["Windows"],
        alternatives: [
            { name: "7-Zip", desc: "The standard for file compression. High compression ratio in the new 7z format and completely open source.", link: "https://www.7-zip.org/" },
            { name: "NanaZip", desc: "A modern fork of 7-Zip designed specifically for Windows 10 and 11, integrating into the new context menu.", link: "https://github.com/M2Team/NanaZip" }
        ]
    },
    {
        id: 10,
        paidName: "Adobe Acrobat Pro",
        category: "Productivity",
        os: ["Windows"],
        alternatives: [
            { name: "PDF24 Creator", desc: "A 100% free offline toolset for merging, splitting, compressing, and converting PDF files without limits.", link: "https://tools.pdf24.org/en/creator" },
            { name: "Xodo PDF", desc: "Excellent for cross-platform PDF viewing and annotation. Great touch support for Windows tablets.", link: "https://xodo.com/" }
        ]
    },
    {
        id: 11,
        paidName: "FL Studio / Ableton",
        category: "Audio",
        os: ["Windows"],
        alternatives: [
            { name: "Cakewalk by BandLab", desc: "A professional-level DAW (Digital Audio Workstation) that was previously paid and is now completely free on Windows.", link: "https://www.bandlab.com/products/cakewalk" },
            { name: "LMMS", desc: "Free, open-source alternative to FL Studio. Great for beat-making and MIDI sequencing.", link: "https://lmms.io/" },
            { name: "Audacity", desc: "The essential tool for basic audio editing, recording, and quick trimming. Simple but reliable.", link: "https://www.audacityteam.org/" }
        ]
    },
    {
        id: 12,
        paidName: "AutoCAD",
        category: "Engineering",
        os: ["Windows"],
        alternatives: [
            { name: "FreeCAD", desc: "A parametric 3D modeler made primarily to design real-life objects of any size.", link: "https://www.freecad.org/" },
            { name: "LibreCAD", desc: "A mature, feature-rich 2D-CAD application with a great community behind it.", link: "https://librecad.org/" }
        ]
    },
    {
        id: 13,
        paidName: "CleanMyMac / CCleaner Pro",
        category: "Utility",
        os: ["Windows", "Android"],
        alternatives: [
            { name: "BleachBit", desc: "Quickly frees disk space and tirelessly guards your privacy. Free and open source.", link: "https://www.bleachbit.org/" },
            { name: "SD Maid 2/SE", desc: "A cleaner for Android that works deeper than others. Extremely effective at finding orphaned files.", link: "https://github.com/curiousCasual/SDMaid-SE" }
        ]
    },
    {
        id: 14,
        paidName: "CamScanner Pro",
        category: "Productivity",
        os: ["Android"],
        alternatives: [
            { name: "Microsoft Lens", desc: "Trims, enhances, and makes pictures of whiteboards and documents readable. Exports to PDF, Word, and PowerPoint.", link: "https://play.google.com/store/apps/details?id=com.microsoft.office.officelens" },
            { name: "vFlat Scan", desc: "Mobile scanning app that automatically flattens curved book pages through AI. No watermarks.", link: "https://www.vflat.com/" }
        ]
    },
    {
        id: 15,
        paidName: "Truecaller Premium",
        category: "Utility",
        os: ["Android"],
        alternatives: [
            { name: "Should I Answer?", desc: "Blocks telemarketers and spam calls based on community ratings. Doesn't harvest your contacts.", link: "https://www.shouldianswer.com/" },
            { name: "Google Phone", desc: "The official app by Google with powerful server-side spam identification. Pre-installed on many Androids.", link: "https://play.google.com/store/apps/details?id=com.google.android.dialer" }
        ]
    },
    {
        id: 16,
        paidName: "Zoom / Google Meet (Premium)",
        category: "Productivity",
        os: ["Web", "Windows", "Android"],
        alternatives: [
            { name: "Jitsi Meet", desc: "Fully encrypted, 100% open source video conferencing solution. No account needed, no time limits.", link: "https://meet.jit.si/" },
            { name: "Discord", desc: "Perfect for screen sharing and high-quality voice/video for smaller groups and communities.", link: "https://discord.com/" }
        ]
    },
    {
        id: 17,
        paidName: "ExpressVPN / NordVPN",
        category: "Utility",
        os: ["Windows", "Android"],
        alternatives: [
            { name: "ProtonVPN", desc: "The only free VPN with no data limits, no ads, and a strict no-logs policy based in Switzerland.", link: "https://protonvpn.com/" },
            { name: "Windscribe", desc: "Offers a generous 10GB free monthly allowance and a powerful built-in ad blocker.", link: "https://windscribe.com/" }
        ]
    },
    {
        id: 18,
        paidName: "Slack (Pro)",
        category: "Productivity",
        os: ["Windows", "Android"],
        alternatives: [
            { name: "Mattermost", desc: "An open-source alternative to Slack. Self-hostable and perfect for team collaboration.", link: "https://mattermost.com/" },
            { name: "Rocket.Chat", desc: "Feature-rich team communication platform that gives you full control over your data.", link: "https://rocket.chat/" }
        ]
    }
];

// No export statement for local file compatibility
window.appData = appData;
