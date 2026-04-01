import React from 'react';

export async function getUrls() {
  try {
    const response = await fetch('/api/urls');
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    console.log(result);
  } catch (err) {
    console.error(err);
  }
}

export async function getUrl(shortCode: string) {
  try {
    const response = await fetch(`/api/stats/${shortCode}`);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    console.log(result);
  } catch (err) {
    console.error(err)
  }
}

export async function postUrl(url: string) {
  try {
    const response = await fetch('/api/shorten', {
      method: 'POST',
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ originalUrl: url }),
    });
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    return result;
  } catch (err) {
    console.error(err);
    throw err;
  }
}

