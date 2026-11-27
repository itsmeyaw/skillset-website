import { siBitbucket, siGit, siGithub, siGitlab } from "simple-icons";

// "Self-hosted" uses the Git logo.
export const hosts = [
  { name: "GitHub", path: siGithub.path },
  { name: "GitLab", path: siGitlab.path },
  { name: "Bitbucket", path: siBitbucket.path },
  { name: "Self-hosted", path: siGit.path },
];
