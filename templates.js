const ICT_TEMPLATES = {
  basic: {
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="author" content="IGCSE ICT Student">
  <title>Basic HTML5 Structure</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Welcome to Cambridge IGCSE ICT</h1>
  <p>This page starts with the standard <strong>&lt;!DOCTYPE html&gt;</strong> structure.</p>
  <p>Switch to the <strong>style.css</strong> tab to edit the presentation layer separately.</p>
</body>
</html>`,
    css: `body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  padding: 28px;
  color: #1e293b;
  background-color: #ffffff;
  line-height: 1.6;
}

h1 {
  color: #1d4ed8;
  font-size: 26px;
  margin-bottom: 10px;
}

p {
  margin-bottom: 10px;
  color: #334155;
}`
  },

  text: {
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Text Formatting &amp; Entities</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Heading 1 (Largest)</h1>
  <h2>Heading 2</h2>
  <h3>Heading 3</h3>
  <p>Regular paragraph with <b>bold</b>, <strong>strong</strong>, <i>italic</i>, <em>emphasis</em>, and <u>underlined</u> text.</p>
  <p>Scientific notation: H<sub>2</sub>O and E = mc<sup>2</sup></p>
  <p>Highlighted text: <mark>Important for Paper 3</mark></p>
  <p>Line break example:<br>This starts on a new line.</p>
  <hr>
  <p>HTML Entities: &copy; 2026 &nbsp;|&nbsp; Less than: &lt; &nbsp;|&nbsp; Greater than: &gt; &nbsp;|&nbsp; Ampersand: &amp;</p>
</body>
</html>`,
    css: `body { font-family: Arial, sans-serif; padding: 20px; line-height: 1.6; color: #1e293b; }
h1 { color: #1d4ed8; }
h2 { color: #2563eb; }
h3 { color: #3b82f6; }
hr { border: none; border-top: 2px solid #cbd5e1; margin: 16px 0; }`
  },

  links: {
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Hyperlinks &amp; Anchors</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1 id="top">Hyperlinks, Anchors &amp; Mailto</h1>
  <ul>
    <li><a href="https://www.cambridgeinternational.org" target="_blank">External Link (opens in new tab)</a></li>
    <li><a href="mailto:student@example.com?subject=IGCSE%20ICT">Email Link (mailto:)</a></li>
    <li><a href="#section2">Jump to Section 2 (Bookmark / Anchor)</a></li>
  </ul>
  <div class="spacer">
    <p>Scroll down or click the bookmark link above...</p>
  </div>
  <h2 id="section2">Section 2 (Anchor Target)</h2>
  <p>You jumped here using an <code>id="section2"</code> bookmark!</p>
  <p><a href="#top">Back to Top</a></p>
</body>
</html>`,
    css: `body { font-family: Arial, sans-serif; padding: 20px; }
a { color: #2563eb; text-decoration: none; font-weight: bold; }
a:hover { color: #dc2626; text-decoration: underline; }
.spacer { height: 260px; background: #f1f5f9; padding: 14px; margin: 16px 0; border-left: 4px solid #2563eb; }`
  },

  lists: {
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Lists Practice</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h2>Unordered List (Bullets)</h2>
  <ul>
    <li>Content layer (HTML)</li>
    <li>Presentation layer (CSS)</li>
    <li>Behaviour layer (JavaScript)</li>
  </ul>
  <h2>Ordered List (Numbered)</h2>
  <ol>
    <li>Plan the webpage structure</li>
    <li>Write HTML tags</li>
    <li>Attach external stylesheet</li>
  </ol>
  <h2>Nested List</h2>
  <ul>
    <li>Paper 2
      <ol>
        <li>Document Production</li>
        <li>Data Manipulation</li>
        <li>Presentations</li>
      </ol>
    </li>
    <li>Paper 3
      <ol>
        <li>Data Analysis (Spreadsheets)</li>
        <li>Website Authoring (HTML &amp; CSS)</li>
      </ol>
    </li>
  </ul>
</body>
</html>`,
    css: `body { font-family: Arial, sans-serif; padding: 20px; line-height: 1.6; }
h2 { color: #2563eb; border-bottom: 2px solid #e2e8f0; padding-bottom: 4px; }`
  },

  tables: {
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Tables Practice</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h2>ICT Exam Timetable (Colspan &amp; Rowspan)</h2>
  <table>
    <thead>
      <tr>
        <th colspan="3">Cambridge IGCSE ICT (0417)</th>
      </tr>
      <tr>
        <th>Category</th>
        <th>Paper</th>
        <th>Duration</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Theory</td>
        <td>Paper 1 - Theory</td>
        <td>1h 30m</td>
      </tr>
      <tr>
        <td rowspan="2">Practical</td>
        <td>Paper 2 - Document, Data &amp; Presentations</td>
        <td>2h 15m</td>
      </tr>
      <tr>
        <td>Paper 3 - Spreadsheets &amp; Website Authoring</td>
        <td>2h 15m</td>
      </tr>
    </tbody>
  </table>
</body>
</html>`,
    css: `body { font-family: Arial, sans-serif; padding: 20px; }
table { width: 100%; border-collapse: collapse; margin-top: 12px; }
th, td { border: 1px solid #334155; padding: 10px; text-align: center; }
th { background: #2563eb; color: #ffffff; }
tbody tr:nth-child(even) { background: #f8fafc; }`
  },

  media: {
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Images, Audio &amp; Video</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h2>Images (&lt;img&gt; with alt attribute)</h2>
  <figure>
    <img src="https://via.placeholder.com/420x160?text=IGCSE+ICT+Banner" alt="Sample IGCSE ICT banner" class="banner">
    <figcaption>Figure 1: Always include the <code>alt</code> attribute for accessibility.</figcaption>
  </figure>
  <h2>Audio Element</h2>
  <audio controls>
    <source src="sample.mp3" type="audio/mpeg">
    Your browser does not support the audio element.
  </audio>
  <h2>Video Element</h2>
  <video width="360" height="200" controls>
    <source src="sample.mp4" type="video/mp4">
    Your browser does not support the video tag.
  </video>
</body>
</html>`,
    css: `body { font-family: Arial, sans-serif; padding: 20px; }
figure { margin: 12px 0; }
.banner { max-width: 100%; height: auto; border: 2px solid #2563eb; border-radius: 6px; }
figcaption { font-size: 12px; color: #64748b; margin-top: 4px; }`
  },

  forms: {
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Complete HTML Forms</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h2>Student Registration Form</h2>
  <form>
    <fieldset>
      <legend>Personal Details</legend>
      <label for="name">Full Name:</label>
      <input type="text" id="name" placeholder="Enter your name" required>
      <label for="email">Email:</label>
      <input type="email" id="email" placeholder="student@example.com">
      <label for="pass">Password:</label>
      <input type="password" id="pass" placeholder="Enter password">
      <label for="age">Age:</label>
      <input type="number" id="age" min="12" max="25" value="16">
      <label for="dob">Exam Date:</label>
      <input type="date" id="dob">
    </fieldset>
    <fieldset>
      <legend>Preferences &amp; Uploads</legend>
      <label for="paper">Preferred Paper:</label>
      <select id="paper">
        <option value="p2">Paper 2</option>
        <option value="p3">Paper 3</option>
      </select>
      <label for="browser">Favorite Browser (datalist):</label>
      <input list="browsers" id="browser" placeholder="Choose or type...">
      <datalist id="browsers">
        <option value="Chrome">
        <option value="Firefox">
        <option value="Edge">
        <option value="Safari">
      </datalist>
      <label for="confidence">Confidence (1–10):</label>
      <input type="range" id="confidence" min="1" max="10" value="7">
      <label for="theme">Theme Color:</label>
      <input type="color" id="theme" value="#2563eb">
      <label for="file">Upload Work:</label>
      <input type="file" id="file">
      <p class="label-inline">Study Mode:</p>
      <label class="inline"><input type="radio" name="mode" value="school" checked> School</label>
      <label class="inline"><input type="radio" name="mode" value="private"> Private</label>
      <label class="inline">
        <input type="checkbox" required> I agree to the exam rules
      </label>
      <label for="notes">Comments:</label>
      <textarea id="notes" rows="3" placeholder="Any questions..."></textarea>
    </fieldset>
    <div class="btn-row">
      <input type="submit" value="Submit Form">
      <input type="reset" value="Reset Form">
    </div>
  </form>
</body>
</html>`,
    css: `body { font-family: Arial, sans-serif; padding: 20px; color: #1e293b; }
form { max-width: 400px; }
fieldset { background: #f8fafc; padding: 14px 16px; border: 1px solid #cbd5e1; border-radius: 8px; margin-bottom: 14px; }
legend { font-weight: bold; color: #1d4ed8; padding: 0 6px; }
label { display: block; margin-top: 10px; font-weight: bold; font-size: 13px; }
.label-inline { margin-top: 12px; font-weight: bold; font-size: 13px; }
.inline { display: inline-flex; align-items: center; gap: 6px; margin-right: 12px; font-weight: normal; }
input[type="text"], input[type="email"], input[type="password"],
input[type="number"], input[type="date"], input[list], select, textarea {
  width: 100%; padding: 7px; margin-top: 4px; border: 1px solid #94a3b8; border-radius: 4px; box-sizing: border-box;
}
.btn-row { display: flex; gap: 10px; }
input[type="submit"], input[type="reset"] { padding: 8px 16px; border: none; border-radius: 6px; cursor: pointer; font-weight: bold; }
input[type="submit"] { background: #2563eb; color: #fff; }
input[type="reset"] { background: #e2e8f0; color: #1e293b; }`
  },

  semantic: {
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Semantic HTML5 Layout</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1>IGCSE ICT Web Portal</h1>
  </header>
  <nav>
    <a href="#">Home</a>
    <a href="#">HTML</a>
    <a href="#">CSS</a>
    <a href="#">Tables</a>
  </nav>
  <main>
    <article>
      <h2>Content vs Presentation Layer</h2>
      <p>Semantic tags such as <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;article&gt;</code>, <code>&lt;aside&gt;</code>, and <code>&lt;footer&gt;</code> make webpages clearer and easier to maintain.</p>
    </article>
    <aside>
      <h3>Exam Tip</h3>
      <p>Always close tags properly and validate your HTML.</p>
    </aside>
  </main>
  <footer>
    <p>&copy; 2026 IGCSE ICT (0417) Practice</p>
  </footer>
</body>
</html>`,
    css: `body { font-family: Arial, sans-serif; margin: 0; color: #1e293b; }
header { background: #2563eb; color: #fff; padding: 16px; text-align: center; }
nav { background: #e2e8f0; padding: 10px; text-align: center; }
nav a { margin: 0 12px; color: #1d4ed8; font-weight: bold; text-decoration: none; }
main { display: flex; gap: 18px; padding: 20px; }
article { flex: 2; }
aside { flex: 1; background: #f1f5f9; padding: 14px; border-left: 4px solid #2563eb; }
footer { background: #0f172a; color: #fff; text-align: center; padding: 10px; margin-top: 20px; }`
  },

  cssBox: {
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>CSS Selectors &amp; Box Model</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1 id="main-title">CSS Selectors &amp; Box Model</h1>
  <p class="highlight">This paragraph is styled using a <strong>class selector</strong> (<code>.highlight</code>).</p>
  <div class="box">Box Model: Content + Padding + Border + Margin</div>
</body>
</html>`,
    css: `/* Element selector */
body { font-family: Arial, sans-serif; padding: 20px; }
/* ID selector */
#main-title { color: #1d4ed8; }
/* Class selector */
.highlight { background: #fef3c7; border-left: 4px solid #f59e0b; padding: 10px; }
/* Box Model */
.box { background: #dbeafe; color: #1e3a8a; padding: 20px; border: 3px solid #2563eb; margin-top: 16px; text-align: center; font-weight: bold; }`
  },

  completeRef: {
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Complete HTML5 tags reference for IGCSE ICT">
  <meta name="keywords" content="HTML, CSS, IGCSE ICT, 0417">
  <title>Complete HTML5 Reference</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <!-- HTML Comments are ignored by the browser -->
  <h1>HTML5 Reference</h1>
  <h4>Heading 4</h4>
  <h5>Heading 5</h5>
  <h6>Heading 6</h6>
  <blockquote>"Web authoring separates content (HTML) from presentation (CSS)."</blockquote>
  <p>Use <abbr title="HyperText Markup Language">HTML</abbr>, <del>old</del> <ins>new</ins> text, and <code>&lt;pre&gt;</code>:</p>
  <pre>body { color: #1e293b; }</pre>
  <h2>Description List (&lt;dl&gt;, &lt;dt&gt;, &lt;dd&gt;)</h2>
  <dl>
    <dt>HTML</dt>
    <dd>Defines the structure and content layer.</dd>
    <dt>CSS</dt>
    <dd>Defines the styling and presentation layer.</dd>
  </dl>
  <h2>Collapsible &amp; Progress</h2>
  <details>
    <summary>Click for IGCSE Paper 3 Tip</summary>
    <p>Always include alt text on images and link your external stylesheet inside &lt;head&gt;.</p>
  </details>
  <p>Course Progress: <progress value="85" max="100"></progress> 85%</p>
  <h2>Embedded Frame (&lt;iframe&gt;)</h2>
  <iframe src="about:blank" title="Embedded frame example" width="100%" height="80"></iframe>
</body>
</html>`,
    css: `/* CSS Comment: Complete reference styles */
body { font-family: Arial, sans-serif; padding: 20px; color: #1e293b; line-height: 1.6; }
blockquote { border-left: 4px solid #2563eb; background: #f1f5f9; padding: 10px 14px; margin: 12px 0; font-style: italic; }
pre { background: #0f172a; color: #e2e8f0; padding: 10px; border-radius: 6px; }
dt { font-weight: bold; color: #1d4ed8; margin-top: 8px; }
dd { margin-left: 16px; }
iframe { border: 1px solid #cbd5e1; border-radius: 6px; margin-top: 8px; }`
  },

  cssComplete: {
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>CSS States, Lists &amp; Tables</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="hero">
    <h1 class="caps">CSS Presentation Layer</h1>
    <p>Link targets, pseudo-classes, list styles, table spacing &amp; typography.</p>
  </div>
  <h2>Link Pseudo-Classes &amp; Targets</h2>
  <p>
    <a href="#one" target="_self">_self</a> |
    <a href="#two" target="_blank">_blank</a> |
    <a href="#three" target="_parent">_parent</a> |
    <a href="#four" target="_top">_top</a>
  </p>
  <h2>All List Styles</h2>
  <ul class="square-list"><li>square bullet</li></ul>
  <ul class="circle-list"><li>circle bullet</li></ul>
  <ul class="none-list"><li>none (no bullet)</li></ul>
  <ol class="roman-list"><li>lower-roman item</li></ol>
  <ol class="alpha-list"><li>upper-alpha item</li></ol>
  <h2>Table with Caption, scope="col", scope="row" &amp; tfoot</h2>
  <table class="spaced">
    <caption>IGCSE ICT Practical Papers</caption>
    <thead>
      <tr><th scope="col">Paper</th><th scope="col">Marks</th></tr>
    </thead>
    <tbody>
      <tr><th scope="row">Paper 2</th><td>70</td></tr>
      <tr><th scope="row">Paper 3</th><td>70</td></tr>
    </tbody>
    <tfoot>
      <tr><th scope="row">Total Practical</th><td>140</td></tr>
    </tfoot>
  </table>
</body>
</html>`,
    css: `body { font-family: Arial, sans-serif; padding: 20px; color: #1e293b; }
.hero {
  background-color: #1e3a8a;
  background-image: linear-gradient(135deg, #1d4ed8, #0f172a);
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
  color: #ffffff;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 16px;
}
.caps { text-transform: uppercase; letter-spacing: 1.5px; margin-bottom: 6px; }
a:link { color: #2563eb; text-decoration: none; font-weight: bold; }
a:visited { color: #7c3aed; }
a:hover { color: #dc2626; text-decoration: underline; }
a:active { color: #f59e0b; }
.square-list { list-style-type: square; }
.circle-list { list-style-type: circle; }
.none-list { list-style-type: none; padding-left: 0; }
.roman-list { list-style-type: lower-roman; }
.alpha-list { list-style-type: upper-alpha; }
.spaced { width: 100%; border-collapse: separate; border-spacing: 6px; }
.spaced caption { font-weight: bold; margin-bottom: 6px; text-align: left; }
.spaced th, .spaced td { border: 1px solid #94a3b8; padding: 8px; vertical-align: middle; text-align: center; }
.spaced thead th { background: #2563eb; color: #fff; }
.spaced tfoot th, .spaced tfoot td { background: #e2e8f0; font-weight: bold; }`
  }
};