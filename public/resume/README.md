# Resume PDF Folder

Place your actual resume PDF here as:

```
public/resume/Anuj_Nishad_Resume.pdf
```

Then update `personalInfo.resumeUrl` in `src/data/portfolio.js` to:

```js
resumeUrl: '/resume/Anuj_Nishad_Resume.pdf',
```

Until a PDF is placed here, the **Download Resume** button opens a clean, print-ready Resume Preview modal generated strictly from your verified details so visitors never hit a broken 404 download link.
