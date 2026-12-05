// The projects on the homepage, shared with llms.txt so the two never disagree.
import raze from "../assets/covers/raze.webp";
import dora from "../assets/covers/dora.webp";
import skayle from "../assets/covers/skayle.webp";
import quo from "../assets/covers/quo.webp";
import playhead from "../assets/covers/playhead.webp";
import kompakt from "../assets/covers/kompakt.webp";

export const openSourceProjects = [
    {
        title: "Quo",
        description: "A tiny Mac browser that feels and works like Arc.",
        href: "https://quobrowser.com/",
        iconSrc: "/assets/quo-icon.webp",
        iconSrcDark: "/assets/quo-icon-light.webp",
        cover: quo,
        coverAlt: "Quo browser screenshot",
        projectType: "open_source",
    },
    {
        title: "Playhead",
        description: "A waveform-based local music player.",
        href: "https://playheadapp.com/",
        iconSrc: "/assets/playhead-icon.webp",
        cover: playhead,
        coverAlt: "Playhead app screenshot",
        projectType: "open_source",
    },
    {
        title: "Kompakt",
        description: "A native Mac app for compressing media.",
        href: "https://kompaktapp.com/",
        iconSrc: "/assets/kompakt-icon.webp",
        cover: kompakt,
        coverAlt: "Kompakt app screenshot",
        projectType: "open_source",
    },
] as const;

export const studioProjects = [
    {
        title: "Raze",
        description: "A brand and web studio.",
        href: "https://razegrowth.com/",
        iconSrc: "/assets/raze-icon.webp",
        cover: raze,
        coverAlt: "Raze website preview",
        projectType: "studio",
    },
    {
        title: "Dora",
        description: "An AI account manager your clients talk to.",
        href: "https://dora.work/",
        iconSrc: "/assets/dora-icon.webp",
        cover: dora,
        coverAlt: "Dora website preview",
        projectType: "studio",
    },
    {
        title: "Skayle",
        description: "Tracks AI search visibility, then writes the content to grow it.",
        href: "https://skayle.ai/",
        iconSrc: "/assets/skayle-icon.webp",
        iconStroke: true,
        cover: skayle,
        coverAlt: "Skayle website preview",
        projectType: "studio",
    },
] as const;
