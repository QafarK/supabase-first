import { createClient } from '@/lib/supabase/server'


const Todos = async () => {
    const supabase = await createClient()
    const { data: todos } = await supabase.from('todos').select()
  return (
    <div>{JSON.stringify(todos)}</div>
  )
}

export default Todos