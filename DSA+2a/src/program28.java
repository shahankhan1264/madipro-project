import java.util.LinkedList;

public class program28 {

    static Integer getIntersection(LinkedList<Integer> l1, LinkedList<Integer> l2) {

        for (Integer x : l1) {
            for (Integer y : l2) {
                if (x.equals(y)) {
                    return x; // common value found
                }
            }
        }
        return null;
    }

    public static void main(String[] args) {

        LinkedList<Integer> l1 = new LinkedList<>();
        l1.add(3);
        l1.add(6);
        l1.add(8);
        l1.add(10);

        LinkedList<Integer> l2 = new LinkedList<>();
        l2.add(4);
        l2.add(8);
        l2.add(10);

        Integer result = getIntersection(l1, l2);

        System.out.println("Intersection at: " + result);
    }
}
