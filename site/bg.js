function setVar(name, value) {
    document.documentElement.style.setProperty(name, value)
}

async function getPalletes(query) {
    const res = await fetch(`https://api.allorigins.win/raw?url=https://colormagic.app/api/palette/search?q=${encodeURIComponent(query)}`);

    if (!res.ok) {
        throw new Error(res.status)
    }

    const json = await res.json();
    const number = Math.floor(Math.random() * 20)
    return json[number].colors ?? [];
}

function applyPalette(colors, prefix) {
    colors.forEach((color, idx) => {
        setVar(`${prefix}${idx}`, color)
    })
}

const COLOR_VAR_PREFIX = '--bg-'
const FALLBACK_DARK = "rgb(60, 81, 103)";
const FALLBACK_LIGHT = "rgba(255, 0, 234, 0.449)";

export async function initPalettes(lightQuery, darkQuery) {
  try {
    const lightColours = await getPalletes(lightQuery);

    if (lightColours.length) {
      applyPalette(lightColours, `${COLOR_VAR_PREFIX}light-`);
    } else {
      setVar(`${COLOR_VAR_PREFIX}light-0`, FALLBACK_LIGHT);
    }
  } catch (err) {
    setVar(`${COLOR_VAR_PREFIX}light-0`, FALLBACK_LIGHT);
    console.warn("Error occured", err, "Defaulting to fallback colors");
  }

  try {
    const darkColours = await getPalletes(darkQuery);

    if (darkColours.length) {
      applyPalette(darkColours, `${COLOR_VAR_PREFIX}dark-`);
    } else {
      setVar(`${COLOR_VAR_PREFIX}dark-0`, FALLBACK_DARK);
    }
  } catch (err) {
    setVar(`${COLOR_VAR_PREFIX}dark-0`, FALLBACK_DARK);
    console.warn("Error occured", err, "Defaulting to fallback colors");
  }

}