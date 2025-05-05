import React from 'react'
import { Link } from '@inertiajs/react';

function UserInfo({auth}) {
  return (
      <div className="flex items-center gap-2">
          <Link href="/dashboard">
              <img
                  src={
                      auth.user.profile_photo
                          ? `/storage/${auth.user.profile_photo}`
                          : "/images/default-profile.png"
                  }
                  alt="Profile"
                  className="w-10 h-10 rounded-full object-cover border-3 border-gray-200 hover:border-teal-600 transition"
              />
          </Link>
          <span className="hidden text-sm font-bold md:block">
              {auth.user.name}
          </span>
      </div>
  );
}

export default UserInfo