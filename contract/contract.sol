// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract MusicPlaylist {

    // A simple structure to store each song
    struct Song {
        string title;
        string artist;
    }

    // Playlist stored using an array (easy for beginners)
    Song[] public playlist;

    // Stores the last played song index
    uint256 public lastPlayed;

    // Event that notifies when a song is played
    event SongPlayed(uint256 index, string title, string artist);

    // Constructor — runs once at deployment
    // No input fields, and no default songs (clean deployment)
    constructor() {}

    // Add a new song to the playlist
    function addSong(string memory _title, string memory _artist) public {
        playlist.push(Song(_title, _artist));
    }

    // Get details of a song
    function getSong(uint256 index) public view returns (string memory, string memory) {
        require(index < playlist.length, "Song does not exist");
        Song memory s = playlist[index];
        return (s.title, s.artist);
    }

    // Get total songs in playlist
    function getSongCount() public view returns (uint256) {
        return playlist.length;
    }

    // Play a song (updates last played + emits event)
    function playSong(uint256 index) public {
        require(index < playlist.length, "Song does not exist");

        lastPlayed = index;

        Song memory s = playlist[index];
        emit SongPlayed(index, s.title, s.artist);
    }
}
