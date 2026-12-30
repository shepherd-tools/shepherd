// Loaded only in the local CLI child. Git operations still use the real adapter.
import GithubService from '../lib/services/github.js';

GithubService.prototype.getDefaultBranchForRepo = async () => 'main';
GithubService.prototype.listPullRequests = async () => [];
