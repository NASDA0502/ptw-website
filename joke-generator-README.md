# Random Joke Generator 😂

A fun, interactive joke generator that fetches random jokes from an external API.

## Features

✨ **Joke Categories**
- General humor
- Programming jokes
- Knock-knock jokes
- Random mix

✨ **Interactive UI**
- Beautiful gradient design
- Smooth animations
- Loading spinner
- Error handling

✨ **Sharing**
- Copy to clipboard
- Share via Web Share API
- Track joke counter

✨ **Keyboard Shortcuts**
- Press SPACEBAR to get next joke
- Works on all devices

## How It Works

1. Fetches jokes from **JokeAPI.dev** (free, no API key needed)
2. Displays setup and punchline separately
3. Animates punchline reveal for better UX
4. Handles both single-line and two-part jokes

## API Used

**JokeAPI.dev** - Free joke API
- No authentication required
- Multiple categories
- Reliable and fast

## Usage

1. Open `joke-generator.html` in your browser
2. Click "Get Joke" to fetch a random joke
3. Use "Toggle Type" to switch joke categories
4. Click "Share" to copy or share the joke
5. Press SPACEBAR for quick laughs!

## File Structure

```
joke-generator.html          # Main HTML file with embedded CSS & JS
joke-generator-README.md     # This documentation
```

## Supported Joke Types

- **Any** - Random from all categories
- **General** - Clean, general humor
- **Programming** - Dev jokes
- **Knock-knock** - Classic knock-knock jokes

## Browser Compatibility

✅ Chrome/Chromium
✅ Firefox
✅ Safari
✅ Edge
✅ Mobile browsers

## Deployment

### Option 1: GitHub Pages (FREE)
1. Push to GitHub
2. Enable GitHub Pages in repo settings
3. Access via: `https://nasda0502.github.io/ptw-website/joke-generator.html`

### Option 2: Direct Browser
- Just open the HTML file locally
- Works without any server!

### Option 3: Simple Web Server
```bash
python -m http.server 8000
# or
npx http-server
```

Then visit: `http://localhost:8000/joke-generator.html`

## Technical Details

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **API**: Fetch API with error handling
- **Animations**: CSS keyframes
- **Storage**: Local variables (refresh resets counter)
- **No dependencies**: Pure vanilla JavaScript

## Future Enhancements

- 📊 Save favorites to localStorage
- 🗑️ Filter by inappropriate content option
- 📱 Progressive Web App (PWA)
- 💾 Local database of jokes
- 🎨 Theme switcher (dark/light mode)
- 🔊 Text-to-speech for punchlines
- 📊 Statistics dashboard

## Error Handling

The app gracefully handles:
- Network failures
- API timeouts
- CORS issues
- Invalid responses

All errors display user-friendly messages.

## License

Free to use and modify. JokeAPI.dev terms apply.

---

**Made with ❤️ for laughs!** 😂
