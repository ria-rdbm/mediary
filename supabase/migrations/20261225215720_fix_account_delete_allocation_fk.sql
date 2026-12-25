-- Account deletion failed for any user who had a stock allocation.
--
-- Deleting auth.users cascades to stock_batches and stock_transactions
-- separately. Each cascade runs as its own internal statement, so when the
-- stock_batches cascade ran before stock_transactions' cascade had removed
-- the allocations, the immediate check on
-- stock_transaction_allocations.stock_batch_id raised 23503 and
-- auth.admin.deleteUser returned "Database error deleting user".
--
-- Making that one check DEFERRABLE INITIALLY DEFERRED moves it to commit
-- time, when every cascade has finished. A direct delete of a batch that
-- still has allocations is still rejected (at commit), so the protection
-- the RESTRICT gave is unchanged.
alter table public.stock_transaction_allocations
  drop constraint stock_transaction_allocations_stock_batch_id_fkey,
  add constraint stock_transaction_allocations_stock_batch_id_fkey
    foreign key (stock_batch_id) references public.stock_batches (id)
    on delete no action deferrable initially deferred;
