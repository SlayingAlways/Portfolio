import voidgptImage from "../assets/voidgpt.png";
import termifyImage from "../assets/Termify.png";

export const projects = [
    {
        title: "VOIDGPT- ChatGPT in localhost",
        description: "A local implementation of ChatGPT with same features (almost) with the Codex Models ad free tokens with OpenAI bridge not API. It is a simple and easy to use application that allows you to chat with ChatGPT in your local machine with internet connection.",
        technologies: ["React", "Node.js", "Express", "OpenAI API"],
        image: voidgptImage,
        link: "https://github.com/SlayingAlways/VOIDGPT",
    },
    {
        title: "Termify - Terminal based Spotify Player",
        description: "A terminal based Spotify player that allows you to play your favorite songs from Spotify in your terminal. It is a simple and easy to use application that allows you to control your Spotify account from your terminal.",
        technologies: ["Python", "Youtube DLP", "Terminal"],
        image: termifyImage,
        link: "https://github.com/SlayingAlways/Termify"
    }
];