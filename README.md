# Vanka Devi Charan — Personal Portfolio

A responsive, dark-themed personal portfolio built with plain HTML, CSS, and JavaScript. No build step or package installation is required.

## Run it in VS Code

1. Open this project folder in VS Code.
2. Open `index.html` and choose **Open with Live Server** if you have the Live Server extension.
3. If you don't have Live Server, open `index.html` in your browser. The page also works as a static website.

## Add your own photograph

Add your photograph to the project folder and name it `profile.jpg`. The portfolio loads that file automatically when the page opens and adjusts the glowing frame to the image's natural aspect ratio. The image uses `object-fit: contain` so it stays proportional without unwanted side gaps or cropping. Include `profile.jpg` when you publish the project. The **+** button can preview another image temporarily in your browser.

The portfolio intentionally starts with an initials-based placeholder; it does not use a stock or generated portrait.

## Publish with GitHub and Vercel

1. Sign in to [GitHub](https://github.com/) from VS Code. You don't need to create a repository in advance.
2. In VS Code, open **Source Control**, choose **Initialize Repository**, stage the project files, write a message such as `Create personal portfolio`, and select **Commit**.
3. Choose **Publish Branch** or **Publish to GitHub** in Source Control, sign in if prompted, then choose a repository name and whether it should be public or private. VS Code will create the GitHub repository and upload the project.
4. Sign in to [Vercel](https://vercel.com/) using GitHub and select **Add New → Project**.
5. Import your portfolio repository. No framework preset or build command is needed; leave the build command empty and use `.` as the output directory if Vercel requests one.
6. Select **Deploy**. Vercel will give you a live website URL and can redeploy it after you publish future changes to GitHub.

The email and phone buttons open email and calling apps. The GitHub and LinkedIn labels are placeholders until you have profile links to add.
