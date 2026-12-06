/*
 * The ads shown on /creative, in order. The first one plays when the page
 * opens (unless the link asks for another with ?v=<id>).
 *
 * To add an ad: drop the video (720p or 1080p H.264 mp4, +faststart) and a
 * poster frame in static/os/media/, then add an entry here. The main
 * portfolio's AriTube gets the same ad separately (static/os/index.html).
 */
window.AF_ADS = [
    {
        id: 'concept-ad',
        title: 'Concept ad',
        meta: 'Spec spot for a YC backed company, name withheld',
        tag: 'Film',
        duration: '2:12',
        src: '/os/media/concept-ad.mp4',
        poster: '/os/media/concept-ad.jpg',
        details: [
            { label: 'Brief', text: 'A concept ad for a YC backed company, name withheld.' },
            {
                label: 'Process',
                text: 'Idea to final cut in days, start to finish on my own. The previz was built and rigged in Blender first, then the scenes and characters were designed against that blocking.',
            },
            {
                label: 'Footage',
                text: 'Generated to match the previz across several video and image models, then cut together, graded and sound designed.',
            },
            { label: 'Motion graphics', text: 'Designed and made by me.' },
            {
                label: 'Made with',
                text: 'Blender · video and image models · Claude Code · GPT Astra · Premiere Pro · CapCut',
            },
        ],
    },
];
