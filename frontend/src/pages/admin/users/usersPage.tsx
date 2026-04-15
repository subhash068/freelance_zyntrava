import { useState, useEffect } from 'react'
import { Card, CardHeader, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { 
  Users, 
  Trash2, 
  Loader2, 
  AlertCircle,
  RefreshCcw,
  Search,
  UserCheck,
  UserX
} from 'lucide-react'
import { Input } from '@/components/ui/Input'
import { supabase } from '@/lib/supabase'

interface UserRecord {
  id: string
  email: string
  full_name: string
  role: string
  avatar_url?: string
  created_at: string
  last_sign_in_at?: string
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<UserRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const fetchUsers = async () => {
    setLoading(true)
    setError(null)
    try {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) throw new Error('Not authenticated')

      const response = await fetch('/api/admin/users', {
        headers: {
          'Authorization': `Bearer ${session.access_token}`
        }
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Failed to fetch users')
      setUsers(data.users)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  const handleDeleteUser = async (userId: string, email: string) => {
    if (!confirm(`Are you absolutely sure you want to delete ${email}? This will remove their login account AND their profile permanently.`)) {
      return
    }

    setDeletingId(userId)
    try {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) throw new Error('Not authenticated')

      const response = await fetch('/api/admin/users', {
        method: 'DELETE',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session.access_token}`
        },
        body: JSON.stringify({ userId })
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Failed to delete user')
      
      setUsers(users.filter(u => u.id !== userId))
    } catch (err: any) {
      alert(`Error: ${err.message}`)
    } finally {
      setDeletingId(null)
    }
  }

  const filteredUsers = users.filter(u => 
    u.email.toLowerCase().includes(searchQuery.toLowerCase()) || 
    u.full_name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold gradient-text">Manage Users</h1>
          <p className="text-muted-foreground mt-1">Control access to your platform and delete accounts.</p>
        </div>
        <Button onClick={fetchUsers} disabled={loading} variant="outline" className="w-fit">
          <RefreshCcw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
          Refresh List
        </Button>
      </div>

      <Card className="border-none bg-card/50 backdrop-blur-md">
        <CardHeader>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input 
              placeholder="Search users by name or email..." 
              className="pl-10 bg-background/50"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent>
          {loading && users.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 space-y-4">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
              <p className="text-muted-foreground">Loading user directory...</p>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center py-12 space-y-4 text-destructive">
              <AlertCircle size={48} />
              <p>{error}</p>
              <Button onClick={fetchUsers}>Try Again</Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border/50 text-muted-foreground text-sm">
                    <th className="pb-4 pt-2 font-medium px-4">User</th>
                    <th className="pb-4 pt-2 font-medium px-4">Role</th>
                    <th className="pb-4 pt-2 font-medium px-4">Joined</th>
                    <th className="pb-4 pt-2 font-medium px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  {filteredUsers.map((user) => (
                    <tr key={user.id} className="group hover:bg-muted/30 transition-colors">
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary shrink-0">
                            {user.full_name[0] || 'U'}
                          </div>
                          <div className="min-w-0">
                            <div className="font-medium truncate">{user.full_name}</div>
                            <div className="text-xs text-muted-foreground truncate">{user.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          user.role === 'admin' 
                            ? 'bg-purple-500/10 text-purple-500' 
                            : 'bg-blue-500/10 text-blue-500'
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-sm text-muted-foreground">
                        {new Date(user.created_at).toLocaleDateString()}
                      </td>
                      <td className="py-4 px-4 text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteUser(user.id, user.email)}
                          disabled={deletingId === user.id}
                          className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                        >
                          {deletingId === user.id ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <>
                              <Trash2 className="w-4 h-4" />
                              <span className="hidden sm:inline ml-2">Delete</span>
                            </>
                          )}
                        </Button>
                      </td>
                    </tr>
                  ))}
                  {filteredUsers.length === 0 && (
                    <tr>
                      <td colSpan={4} className="text-center py-12 text-muted-foreground">
                        No users found matching your search.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-none bg-primary/5 border border-primary/10">
          <CardContent className="p-6 flex gap-4">
            <div className="p-3 rounded-xl bg-primary/10 text-primary">
              <UserCheck size={24} />
            </div>
            <div>
              <h3 className="font-bold">Total Accounts</h3>
              <p className="text-2xl font-bold text-primary">{users.length}</p>
              <p className="text-xs text-muted-foreground mt-1">Active users in your system</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-none bg-destructive/5 border border-destructive/10">
          <CardContent className="p-6 flex gap-4 text-destructive">
            <div className="p-3 rounded-xl bg-destructive/10">
              <UserX size={24} />
            </div>
            <div>
              <h3 className="font-bold">Dangerous Action</h3>
              <p className="text-xs mt-1">Deleting a user here removes them from both Authentication and the Database permanently.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
