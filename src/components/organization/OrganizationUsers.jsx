'use client';

import { Users, Mail, Calendar, User as UserIcon, Shield, Search } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { useState } from 'react';

// eslint-disable-next-line react/prop-types
export function OrganizationUsers({ organization }) {
  const [searchQuery, setSearchQuery] = useState('');

  if (!organization || !organization.members) {
    return (
      <div className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
        <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-600 dark:text-gray-400 text-lg font-medium">No users found</p>
        <p className="text-gray-500 dark:text-gray-500 text-sm mt-2">This organization has no members yet.</p>
      </div>
    );
  }

  const members = organization.members || [];
  const owner = organization.owner;

  // Combine owner and members, ensuring owner is first
  const allUsers = owner
    ? [
        {
          ...owner,
          role: 'owner',
          isOwner: true,
        },
        ...members.filter((m) => m.id !== owner.id),
      ]
    : members;

  // Filter users based on search query
  const filteredUsers = allUsers.filter((user) => {
    const query = searchQuery.toLowerCase();
    return (
      (user.full_name || user.user_name || '').toLowerCase().includes(query) ||
      (user.email || user.user_email || '').toLowerCase().includes(query) ||
      (user.username || '').toLowerCase().includes(query)
    );
  });

  const getRoleBadge = (role, isOwner) => {
    if (isOwner || role === 'owner') {
      return (
        <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300">
          <Shield size={12} className="mr-1" />
          Owner
        </Badge>
      );
    }
    return (
      <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300">
        <UserIcon size={12} className="mr-1" />
        Member
      </Badge>
    );
  };

  const getInitials = (name, email) => {
    if (name) {
      return name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
    }
    if (email) {
      return email[0].toUpperCase();
    }
    return '?';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Team Members</h3>
        <p className="text-gray-600 dark:text-gray-400">Manage and view all members in this organization</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <Card className="p-6 border-gray-200 dark:border-gray-800 hover:shadow-lg transition-all bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-900/10 dark:to-blue-800/10">
          <div className="flex items-start justify-between mb-4">
            <span className="text-gray-700 dark:text-gray-300 text-sm font-semibold uppercase tracking-wide">Total Users</span>
            <div className="w-10 h-10 rounded-lg bg-blue-500 flex items-center justify-center shadow-sm">
              <Users className="w-5 h-5 text-white" />
            </div>
          </div>
          <div className="text-4xl font-bold text-blue-600 dark:text-blue-400">{allUsers.length}</div>
          <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">Active members</p>
        </Card>

        <Card className="p-6 border-gray-200 dark:border-gray-800 hover:shadow-lg transition-all bg-gradient-to-br from-purple-50 to-purple-100/50 dark:from-purple-900/10 dark:to-purple-800/10">
          <div className="flex items-start justify-between mb-4">
            <span className="text-gray-700 dark:text-gray-300 text-sm font-semibold uppercase tracking-wide">Organization Owner</span>
            <div className="w-10 h-10 rounded-lg bg-purple-500 flex items-center justify-center shadow-sm">
              <Shield className="w-5 h-5 text-white" />
            </div>
          </div>
          <div className="text-xl font-bold text-purple-600 dark:text-purple-400 truncate">
            {owner ? (owner.full_name || owner.user_name || 'Owner') : 'N/A'}
          </div>
          <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">Primary administrator</p>
        </Card>

        <Card className="p-6 border-gray-200 dark:border-gray-800 hover:shadow-lg transition-all bg-gradient-to-br from-green-50 to-green-100/50 dark:from-green-900/10 dark:to-green-800/10">
          <div className="flex items-start justify-between mb-4">
            <span className="text-gray-700 dark:text-gray-300 text-sm font-semibold uppercase tracking-wide">Created On</span>
            <div className="w-10 h-10 rounded-lg bg-green-500 flex items-center justify-center shadow-sm">
              <Calendar className="w-5 h-5 text-white" />
            </div>
          </div>
          <div className="text-xl font-bold text-green-600 dark:text-green-400">
            {organization.created_at ? new Date(organization.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'N/A'}
          </div>
          <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">Organization start date</p>
        </Card>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search users by name or email..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-12 pr-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm"
        />
      </div>

      {/* Users List */}
      {filteredUsers.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredUsers.map((user) => (
            <Card
              key={user.id}
              className="p-6 border-gray-200 dark:border-gray-800 hover:shadow-xl hover:-translate-y-1 transition-all duration-200 bg-white dark:bg-gray-900"
            >
              <div className="flex items-start gap-4">
                <Avatar className="w-16 h-16 ring-2 ring-gray-100 dark:ring-gray-800">
                  <AvatarImage
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.email || user.user_email || user.id}`}
                  />
                  <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white text-lg font-semibold">
                    {getInitials(user.full_name || user.user_name, user.email || user.user_email)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-lg text-gray-900 dark:text-white truncate mb-1">
                        {user.full_name || user.user_name || 'Unknown User'}
                      </h4>
                      <div className="flex items-center gap-2">
                        <Mail size={14} className="text-gray-400 flex-shrink-0" />
                        <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                          {user.email || user.user_email || 'No email'}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                    {getRoleBadge(user.role, user.isOwner)}
                    {user.username && (
                      <span className="text-xs font-medium text-gray-500 dark:text-gray-400">@{user.username}</span>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
          <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400 text-lg font-semibold mb-2">No users found</p>
          <p className="text-gray-500 dark:text-gray-500 text-sm">
            {searchQuery ? 'Try adjusting your search terms.' : 'No users match your search criteria.'}
          </p>
        </div>
      )}
    </div>
  );
}

