/* ===========================================================
   PUP Library - shared data layer (frontend only, localStorage)
   Simulated authentication: demo data only, not production security.
   =========================================================== */
const LibraryDB = (() => {
  const KEY = 'pup_lib_db_v2';
  const SEED_VERSION = 3; // bump when new sample books/users are added
  const DAY = 24 * 60 * 60 * 1000;
  const LOAN_DAYS = 14;
  const MAX_BORROW = 3;
  const FINE_PER_DAY = 10;
  const STAFF_ROLES = ['librarian', 'assistant_librarian']; // only staff manage books and transactions
  const GENRES = ['Computer Science', 'Information Technology', 'Software Engineering',
                  'Mathematics', 'Business', 'Literature', 'Manga', 'Manhwa', 'Anime & Animation', 'Others'];

  const ok = (extra = {}) => ({ success: true, ...extra });
  const denied = role => !STAFF_ROLES.includes(role); // permission guard for staff-only actions
  const fail = message => ({ success: false, message });
  const iso = ms => new Date(ms).toISOString();
  const now = () => Date.now();

  function seed() {
    const t = now();
    return {
      seedVersion: SEED_VERSION,
      users: [
        { id: '2024-00547-BN-0', password: 'Yujin12345', name: 'Eugene Dominic A. Digo', email: 'Digoeugene2@gmail.com', role: 'student' },
        { id: 'FAC-2024-0001', password: 'faculty123', name: 'Prof. Dr. Santos', email: 'teacher@pup.edu.ph', role: 'faculty' },
        { id: 'FAC-2024-0002', password: 'faculty456', name: 'Prof. Maria Garcia', email: 'faculty2@pup.edu.ph', role: 'faculty' },
        { id: 'LIB-2024-0001', password: 'librarian123', name: 'Head Librarian', email: 'library@pup.edu.ph', role: 'librarian' },
        { id: 'LIB-2024-0002', password: 'assistant123', name: 'Assistant Librarian', email: 'assistant@pup.edu.ph', role: 'assistant_librarian' }
      ],
      books: [
        { id: 'B001', title: 'Clean Code', author: 'Robert C. Martin', isbn: '978-0132350884', publisher: 'Prentice Hall', year: 2008, genre: 'Software Engineering', description: 'A handbook of agile software craftsmanship.', totalCopies: 5, availableCopies: 4 },
        { id: 'B002', title: 'The Pragmatic Programmer', author: 'Andrew Hunt', isbn: '978-0135957059', publisher: 'Addison-Wesley', year: 2019, genre: 'Software Engineering', description: 'Practical advice for developers.', totalCopies: 3, availableCopies: 2 },
        { id: 'B003', title: 'Introduction to Algorithms', author: 'Cormen et al.', isbn: '978-0262033848', publisher: 'MIT Press', year: 2022, genre: 'Computer Science', description: 'Comprehensive algorithms textbook.', totalCopies: 3, availableCopies: 2 },
        { id: 'B004', title: 'Discrete Mathematics', author: 'Kenneth Rosen', isbn: '978-1259676512', publisher: 'McGraw-Hill', year: 2018, genre: 'Mathematics', description: 'Logic, sets, graphs and proofs.', totalCopies: 4, availableCopies: 4 },
        { id: 'B005', title: 'Database System Concepts', author: 'Silberschatz et al.', isbn: '978-0078022159', publisher: 'McGraw-Hill', year: 2019, genre: 'Information Technology', description: 'Relational models, SQL and design.', totalCopies: 2, availableCopies: 2 },
        { id: 'B006', title: 'Death Note', author: 'Tsugumi Ohba (story), Takeshi Obata (art)', isbn: 'PENDING-B006', publisher: 'Viz Media', year: 2005, genre: 'Manga', description: 'A student gains a notebook that can kill anyone whose name is written in it.', totalCopies: 3, availableCopies: 3 },
        { id: 'B007', title: 'Fullmetal Alchemist', author: 'Hiromu Arakawa', isbn: 'PENDING-B007', publisher: 'Viz Media', year: 2005, genre: 'Manga', description: 'Two brothers attempt forbidden alchemy and pay a terrible price.', totalCopies: 3, availableCopies: 3 },
        { id: 'B008', title: 'Chainsaw Man', author: 'Tatsuki Fujimoto', isbn: 'PENDING-B008', publisher: 'Viz Media', year: 2020, genre: 'Manga', description: 'A devil hunter with a chainsaw for a head.', totalCopies: 2, availableCopies: 2 },
        { id: 'B009', title: 'Solo Leveling', author: 'Chugong (story), Dubu (art)', isbn: 'PENDING-B009', publisher: 'Ize Press', year: 2021, genre: 'Manhwa', description: 'The weakest hunter gains a system that lets him level up without limit.', totalCopies: 3, availableCopies: 3 },
        { id: 'B010', title: 'Lore Olympus', author: 'Rachel Smythe', isbn: 'PENDING-B010', publisher: 'Webtoon', year: 2021, genre: 'Manhwa', description: 'A modern retelling of the myth of Hades and Persephone.', totalCopies: 2, availableCopies: 2 },
        { id: 'B011', title: "The Animator's Survival Kit", author: 'Richard Williams', isbn: 'PENDING-B011', publisher: 'Faber and Faber', year: 2001, genre: 'Anime & Animation', description: 'A practical guide to the fundamentals of animation.', totalCopies: 2, availableCopies: 2 }
      ],
      transactions: [
        { id: 'T-1001', userId: '2024-00547-BN-0', bookId: 'B001', status: 'borrowed', requestedAt: iso(t - 16 * DAY), borrowDate: iso(t - 16 * DAY), dueDate: iso(t - 2 * DAY), returnDate: null, fineAmount: 0, finePaid: false },
        { id: 'T-1002', userId: '2024-00547-BN-0', bookId: 'B002', status: 'borrowed', requestedAt: iso(t - 3 * DAY), borrowDate: iso(t - 3 * DAY), dueDate: iso(t + 11 * DAY), returnDate: null, fineAmount: 0, finePaid: false },
        { id: 'T-1003', userId: 'FAC-2024-0001', bookId: 'B003', status: 'pending', requestedAt: iso(t - DAY), borrowDate: null, dueDate: null, returnDate: null, fineAmount: 0, finePaid: false },
        { id: 'T-1004', userId: 'FAC-2024-0002', bookId: 'B003', status: 'borrowed', requestedAt: iso(t - 5 * DAY), borrowDate: iso(t - 5 * DAY), dueDate: iso(t + 9 * DAY), returnDate: null, fineAmount: 0, finePaid: false }
      ]
    };
  }

  function write(db) { localStorage.setItem(KEY, JSON.stringify(db)); }

  function read() {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      try {
        const db = JSON.parse(raw);
        if (db.seedVersion !== SEED_VERSION) {
          // One-time upgrade: add newly shipped sample records without touching existing data
          const s = seed();
          s.books.forEach(b => { if (!db.books.some(x => x.id === b.id)) db.books.push(b); });
          s.users.forEach(u => { if (!db.users.some(x => x.id === u.id)) db.users.push(u); });
          db.seedVersion = SEED_VERSION;
          write(db);
        }
        return db;
      } catch (e) { /* corrupted: reseed below */ }
    }
    const db = seed();
    write(db);
    return db;
  }

  // ---------- helpers ----------
  const isActive = t => t.status === 'borrowed' || t.status === 'pending';

  function overdueDays(t) {
    if (t.status !== 'borrowed' || !t.dueDate) return 0;
    const late = Math.floor((now() - Date.parse(t.dueDate)) / DAY);
    return late > 0 ? late : 0;
  }

  // Positive = days left before the due date; 0 or below = due today / past due
  function daysBeforeOverdue(t) {
    if (t.status !== 'borrowed' || !t.dueDate) return null;
    return Math.floor((Date.parse(t.dueDate) - now()) / DAY);
  }

  function fineOf(t) {
    return t.status === 'returned' ? (t.fineAmount || 0) : overdueDays(t) * FINE_PER_DAY;
  }

  // Money still owed on a transaction
  function outstanding(t) {
    if (t.status === 'borrowed') return fineOf(t);
    if (t.status === 'returned' && !t.finePaid) return t.fineAmount || 0;
    return 0;
  }

  function enrich(t, db) {
    const book = db.books.find(b => b.id === t.bookId);
    const user = db.users.find(u => u.id === t.userId);
    return {
      ...t,
      book,
      user,
      bookTitle: book ? book.title : '(deleted book)',
      userName: user ? user.name : t.userId,
      overdueDays: overdueDays(t),
      daysBefore: daysBeforeOverdue(t),
      fine: fineOf(t)
    };
  }

  function nextBookId(db) {
    const n = Math.max(0, ...db.books.map(b => parseInt(b.id.slice(1), 10) || 0)) + 1;
    return 'B' + String(n).padStart(3, '0');
  }

  function nextTxnId(db) {
    const n = Math.max(1000, ...db.transactions.map(t => parseInt(t.id.slice(2), 10) || 0)) + 1;
    return 'T-' + n;
  }

  // ---------- users & auth ----------
  function getUser(id) {
    const key = String(id || '').toLowerCase();
    return read().users.find(u => u.id.toLowerCase() === key) || null;
  }

  function login(id, password) {
    const user = getUser(id);
    if (!user) return fail('ID not found in our system.');
    if (user.password !== password) return fail('Password is incorrect.');
    return ok({ user });
  }

  function register({ name, email, id, password, confirm }) {
    name = (name || '').trim();
    id = (id || '').trim();
    email = (email || '').trim();
    if (!name || !id || !password || !confirm) return fail('Please fill in all required fields.');
    const isFaculty = /^FAC-\d{4}-\d{4}$/i.test(id);
    const isStudent = /^\d{4}-\d{5}-BN-\d$/i.test(id);
    if (!isFaculty && !isStudent) return fail('ID must look like 2024-00001-BN-0 (student) or FAC-2024-0003 (faculty).');
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail('Please enter a valid email address.');
    if (password.length < 6) return fail('Password must be at least 6 characters.');
    if (password !== confirm) return fail('Passwords do not match.');
    if (getUser(id)) return fail('This ID is already registered.');
    const role = isFaculty ? 'faculty' : 'student';
    const db = read();
    db.users.push({ id: id.toUpperCase(), password, name, email, role });
    write(db);
    return ok({ role });
  }

  // ---------- books ----------
  function getBooks() { return read().books; }
  function getBook(id) { return read().books.find(b => b.id === id) || null; }

  function saveBook(data, bookId = null, actorRole) {
    if (denied(actorRole)) return fail('Only librarians can add or edit books.');
    const db = read();
    const title = (data.title || '').trim();
    const author = (data.author || '').trim();
    const isbn = (data.isbn || '').trim();
    const genre = (data.genre || '').trim();
    const total = parseInt(data.totalCopies, 10);
    if (!title || !author || !isbn || !genre) return fail('Title, author, ISBN and genre are required.');
    if (Number.isNaN(total) || total < 0) return fail('Total copies must be 0 or more.');
    if (db.books.some(b => b.isbn === isbn && b.id !== bookId)) return fail('Another book already uses this ISBN.');

    const fields = {
      title, author, isbn, genre,
      publisher: (data.publisher || '').trim(),
      year: parseInt(data.year, 10) || null,
      description: (data.description || '').trim()
    };

    if (bookId) {
      const book = db.books.find(b => b.id === bookId);
      if (!book) return fail('Book not found.');
      const onLoan = book.totalCopies - book.availableCopies;
      if (total < onLoan) return fail(`Total copies cannot be lower than the ${onLoan} copy(ies) currently on loan.`);
      Object.assign(book, fields, { totalCopies: total, availableCopies: total - onLoan });
    } else {
      db.books.push({ id: nextBookId(db), ...fields, totalCopies: total, availableCopies: total });
    }
    write(db);
    return ok();
  }

  function deleteBook(bookId, actorRole) {
    if (denied(actorRole)) return fail('Only librarians can delete books.');
    const db = read();
    if (db.transactions.some(t => t.bookId === bookId && isActive(t))) {
      return fail('This book has active or pending loans. Return or reject them first.');
    }
    db.books = db.books.filter(b => b.id !== bookId); // transactions are kept as history
    write(db);
    return ok();
  }

  // ---------- borrowing workflow ----------
  function requestBorrow(userId, bookId) {
    const db = read();
    const book = db.books.find(b => b.id === bookId);
    if (!book) return fail('Book not found.');
    const mine = db.transactions.filter(t => t.userId === userId);
    if (mine.some(t => t.bookId === bookId && isActive(t))) return fail('You already have an active request or loan for this book.');
    if (mine.filter(isActive).length >= MAX_BORROW) return fail(`Borrowing limit reached (${MAX_BORROW} books at a time).`);
    if (mine.some(t => overdueDays(t) > 0)) return fail('You have overdue books. Please return them before borrowing again.');
    if (book.availableCopies <= 0) return fail('No copies available right now.');
    db.transactions.push({
      id: nextTxnId(db), userId, bookId, status: 'pending',
      requestedAt: iso(now()), borrowDate: null, dueDate: null, returnDate: null,
      fineAmount: 0, finePaid: false
    });
    write(db);
    return ok();
  }

  function approveRequest(txnId, actorRole) {
    if (denied(actorRole)) return fail('Only librarians can approve requests.');
    const db = read();
    const t = db.transactions.find(x => x.id === txnId);
    if (!t || t.status !== 'pending') return fail('This request is no longer pending.');
    const book = db.books.find(b => b.id === t.bookId);
    if (!book) return fail('The requested book no longer exists.');
    if (book.availableCopies <= 0) return fail('No copies left to lend.');
    const ms = now();
    Object.assign(t, { status: 'borrowed', borrowDate: iso(ms), dueDate: iso(ms + LOAN_DAYS * DAY) });
    book.availableCopies -= 1;
    write(db);
    return ok();
  }

  function rejectRequest(txnId, actorRole) {
    if (denied(actorRole)) return fail('Only librarians can reject requests.');
    const db = read();
    const t = db.transactions.find(x => x.id === txnId);
    if (!t || t.status !== 'pending') return fail('This request is no longer pending.');
    t.status = 'rejected';
    write(db);
    return ok();
  }

  function returnBook(txnId, actorRole) {
    if (denied(actorRole)) return fail('Only librarians can process returns.');
    const db = read();
    const t = db.transactions.find(x => x.id === txnId);
    if (!t || t.status !== 'borrowed') return fail('This book is not currently on loan.');
    t.fineAmount = overdueDays(t) * FINE_PER_DAY; // compute before status changes
    t.status = 'returned';
    t.returnDate = iso(now());
    const book = db.books.find(b => b.id === t.bookId);
    if (book) book.availableCopies = Math.min(book.totalCopies, book.availableCopies + 1);
    write(db);
    return ok({ fine: t.fineAmount });
  }

  function markFinePaid(txnId, actorRole) {
    if (denied(actorRole)) return fail('Only librarians can record fine payments.');
    const db = read();
    const t = db.transactions.find(x => x.id === txnId);
    if (!t || t.status !== 'returned' || !t.fineAmount || t.finePaid) return fail('No unpaid fine on this record.');
    t.finePaid = true;
    write(db);
    return ok();
  }

  // ---------- queries ----------
  function getTransactions(filterFn) {
    const db = read();
    return db.transactions.map(t => enrich(t, db)).filter(filterFn || (() => true)).reverse();
  }

  function getUserTransactions(userId) {
    return getTransactions(t => t.userId === userId);
  }

  function borrowersOf(bookId) {
    return getTransactions(t => t.bookId === bookId && t.status === 'borrowed');
  }

  function getBorrowerSummaries() {
    const db = read();
    return db.users
      .filter(u => u.role === 'student' || u.role === 'faculty')
      .map(u => {
        const txns = db.transactions.filter(t => t.userId === u.id).map(t => enrich(t, db));
        const active = txns.filter(t => t.status === 'borrowed');
        return {
          user: u,
          active,
          activeCount: active.length,
          pendingCount: txns.filter(t => t.status === 'pending').length,
          totalBorrowed: txns.filter(t => t.status === 'borrowed' || t.status === 'returned').length,
          unpaidFines: txns.reduce((s, t) => s + outstanding(t), 0)
        };
      });
  }

  function getStats() {
    const db = read();
    const txns = db.transactions.map(t => enrich(t, db));
    const totalCopies = db.books.reduce((s, b) => s + b.totalCopies, 0);
    const availableCopies = db.books.reduce((s, b) => s + b.availableCopies, 0);
    return {
      totalUsers: db.users.length,
      totalBooks: db.books.length,
      totalCopies,
      availableCopies,
      borrowedCopies: totalCopies - availableCopies,
      pendingRequests: txns.filter(t => t.status === 'pending').length,
      overdueBooks: txns.filter(t => t.overdueDays > 0).length,
      outstandingFines: txns.reduce((s, t) => s + outstanding(t), 0)
    };
  }

  return {
    KEY, GENRES, LOAN_DAYS, MAX_BORROW, FINE_PER_DAY, STAFF_ROLES,
    getUser, login, register,
    getBooks, getBook, saveBook, deleteBook,
    requestBorrow, approveRequest, rejectRequest, returnBook, markFinePaid,
    getTransactions, getUserTransactions, borrowersOf, getBorrowerSummaries, getStats,
    overdueDays, daysBeforeOverdue, fineOf, outstanding, isActive,
    resetDemo() { localStorage.removeItem(KEY); return read(); }
  };
})();