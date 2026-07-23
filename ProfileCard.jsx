import React from 'react';

export default function ProfileCard({ profile }) {
  return (
    <div className="w-80 bg-zinc-900 border border-white/10 rounded-3xl p-6 shadow-2xl text-center">
      <img
        src={profile.avatar}
        alt="avatar"
        className="w-24 h-24 mx-auto rounded-full border-4 border-white object-cover"
      />
      <h2 className="text-2xl font-bold mt-4">{profile.name}</h2>
      <p className="text-zinc-400 mt-1 text-sm max-w-[220px] mx-auto">
        {profile.bio}
      </p>
      <div className="mt-8 space-y-3">
        {profile.links.slice(0, 4).map((l, i) => (
          <a
            key={i}
            href={l.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-white text-black py-4 rounded-2xl font-medium text-sm hover:bg-zinc-100 transition-colors"
          >
            {l.label}
          </a>
        ))}
      </div>
      <div className="mt-8 text-xs text-zinc-500 font-light">
        Scroll untuk lihat lebih banyak
      </div>
    </div>
  );
}
