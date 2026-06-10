public class program37 {
    static int sqrt(int x) {
        if(x == 0 || x == 1) return x;
        int l = 1, r = x, result = 0;
        while(l <= r) {
            int m = l + (r - l) / 2;
            if(m == x / m) return m;
            if(m < x / m) {
                l = m + 1;
                result = m;
            } else {
                r = m - 1;
            }
        }
        return result;
    }
    
    public static void main(String[] args) {
        int x = 25;
        System.out.println("Square root: " + sqrt(x));
    }
}
