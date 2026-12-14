---
type: 'release'
date: '{{ .Date }}' # publish date
draft: true 
releaseDate: '{{ .Date }}' # release date
title: '{{ replace .File.ContentBaseName "-" " " | title }}' # track name, without any remix/featuring credit
baseArtists: ['Jupiter Storm'] # original artist(s)
featuredArtist: '' # featured artist, for a "featuring" release (shown as FEATURING <ARTIST>)
remixArtist: '' # remix artist, for a remix (shown as <ARTIST> REMIX)
releaseType: 'single'      # single/EP/LP
tracks: []      # tracklist if not single
label: 'Label Name' # name of label
landingPageUrl: '' # release landing page link
---

This is the description of a new release from **Jupiter Storm**. 

Here is some _italic_ text in another paragraph, as part of the description body.

