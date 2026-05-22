import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  'https://xgsmmxosejpdaexqrama.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inhnc21teG9zZWpwZGFleHFyYW1hIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg1MDYxODAsImV4cCI6MjA5NDA4MjE4MH0.S0LxDWnoKh03sbM2sNQXPpnkPLxPzwTxfPCJhQtlnxo'
)

async function signUp() {
  console.log('Signing up...')
  const { data, error } = await supabase.auth.signUp({
    email: 'vembumariamman@gmail.com',
    password: 'Vmamman@123',
  })
  console.log('Data:', data)
  console.log('Error:', error)
}

signUp()
